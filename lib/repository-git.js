import { promises as fs } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
function failure(message, code = "error.repo.invalid", params) {
  return Object.assign(new Error(message), {
    code,
    statusCode: 400,
    ...params && typeof params === "object" && !Array.isArray(params) ? { params } : {}
  });
}
function safePath(value, allowEmpty = false) {
  if (typeof value !== "string" || value.length > 512 || !value && !allowEmpty) throw failure("Invalid repository path");
  if (!value) return value;
  const parts = value.split("/");
  if (parts.length > 64 || parts.some(
    (p) => !p || p === "." || p === ".." || /[\\:<>\"|?*\x00-\x1f]/.test(p) || /[. ]$/.test(p) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(p)
  )) {
    throw failure("Unsafe repository path");
  }
  return value;
}
function parseGitUrl(input = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw failure("Repository parameters must be an object");
  if (["ref", "subdirectory"].some((key) => input[key] !== void 0 && typeof input[key] !== "string")) {
    throw failure("Repository branch and subdirectory must be strings");
  }
  let raw = typeof input.url === "string" ? input.url.trim() : "";
  if (!raw || raw.length > 2048 || /[%?#\s]/.test(raw)) throw failure("Invalid repository address");
  const isLocalPath = raw.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(raw);
  if (!isLocalPath && /\\/.test(raw)) throw failure("Invalid repository address");
  if (raw.startsWith("-") || raw.includes("::")) throw failure("Unsafe repository address");
  if (/@/.test(raw)) throw failure("Repository address cannot contain a username or password");
  if (raw.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(raw)) {
    const normalized = raw.replace(/\\/g, "/").replace(/\/$/, "");
    const parts = normalized.split("/");
    const name2 = (parts.pop() || "").replace(/\.git$/, "").toLowerCase();
    const owner2 = (parts.pop() || "local").toLowerCase();
    const ref2 = input.ref || "";
    const subdirectory2 = safePath(input.subdirectory || "", true);
    return { owner: owner2, name: name2, ref: ref2, subdirectory: subdirectory2, url: raw };
  }
  if (!raw.includes("://")) {
    const parts = raw.replace(/\/$/, "").split("/");
    const owner2 = (parts[0] || "").toLowerCase();
    const name2 = (parts[1] || "").replace(/\.git$/, "").toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{0,38}$/.test(owner2) || !/^[a-z0-9_.-]{1,100}$/.test(name2) || name2 === "." || name2 === ".." || parts.length !== 2) {
      throw failure("Enter a public Git repository address or owner/repo");
    }
    const ref2 = input.ref || "";
    if (typeof ref2 !== "string" || ref2.length > 200 || ref2 && !/^[a-zA-Z0-9_./-]+$/.test(ref2) || ref2.includes("..") || ref2.startsWith("/") || ref2.endsWith("/")) {
      throw failure("Invalid repository branch");
    }
    const subdirectory2 = safePath(input.subdirectory || "", true);
    return { owner: owner2, name: name2, ref: ref2, subdirectory: subdirectory2 };
  }
  if (raw.startsWith("https://github.com/")) {
    const stripped = raw.slice(19);
    const parts = stripped.replace(/\/$/, "").split("/");
    const owner2 = (parts[0] || "").toLowerCase();
    const name2 = (parts[1] || "").replace(/\.git$/, "").toLowerCase();
    if (!/^[a-z0-9][a-z0-9-]{0,38}$/.test(owner2) || !/^[a-z0-9_.-]{1,100}$/.test(name2) || name2 === "." || name2 === ".." || parts.length > 2 && (parts[2] !== "tree" || !parts[3])) {
      throw failure("Enter a public GitHub repository address or owner/repo");
    }
    const ref2 = input.ref || parts[3] || "";
    if (typeof ref2 !== "string" || ref2.length > 200 || ref2 && !/^[a-zA-Z0-9_./-]+$/.test(ref2) || ref2.includes("..") || ref2.startsWith("/") || ref2.endsWith("/")) {
      throw failure("Invalid repository branch");
    }
    const subdirectory2 = safePath(input.subdirectory || parts.slice(4).join("/"), true);
    return { owner: owner2, name: name2, ref: ref2, subdirectory: subdirectory2 };
  }
  let urlObj;
  try {
    urlObj = new URL(raw);
  } catch {
    throw failure("Invalid repository address");
  }
  if (urlObj.protocol !== "https:" && urlObj.protocol !== "http:") {
    throw failure("Git repository addresses must use HTTP or HTTPS");
  }
  if (urlObj.hostname === "github.com" && urlObj.protocol !== "https:") {
    throw failure("GitHub repositories require HTTPS addresses");
  }
  if (urlObj.hostname.startsWith("github.com.") || urlObj.hostname.endsWith(".evil")) {
    throw failure("Invalid repository address");
  }
  if (urlObj.username || urlObj.password) {
    throw failure("Repository address cannot contain a username or password");
  }
  if (!urlObj.hostname || urlObj.hostname.startsWith("-")) {
    throw failure("Invalid repository address");
  }
  let pathname = urlObj.pathname;
  let extractedRef = "";
  let extractedSubdir = "";
  let targetPath = pathname;
  const proxyMatch = raw.match(/^https?:\/\/[^/]+\/(https?:\/\/.+)$/i) || raw.match(/^https?:\/\/[^/]+\/(github\.com\/.+)$/i);
  if (proxyMatch) {
    try {
      const innerUrl = proxyMatch[1].startsWith("http") ? new URL(proxyMatch[1]) : new URL("https://" + proxyMatch[1]);
      targetPath = innerUrl.pathname;
    } catch {
    }
  }
  const treeMarkers = ["/-/tree/", "/-/blob/", "/src/branch/", "/src/tag/", "/tree/"];
  for (const marker of treeMarkers) {
    const idx = targetPath.indexOf(marker);
    if (idx !== -1) {
      const rest = targetPath.slice(idx + marker.length);
      targetPath = targetPath.slice(0, idx);
      const slash = rest.indexOf("/");
      if (slash !== -1) {
        extractedRef = decodeURIComponent(rest.slice(0, slash));
        extractedSubdir = decodeURIComponent(rest.slice(slash + 1));
      } else {
        extractedRef = decodeURIComponent(rest);
      }
      break;
    }
  }
  targetPath = targetPath.replace(/\/$/, "");
  const segments = targetPath.split("/").filter(Boolean);
  if (!segments.length) throw failure("Invalid repository address");
  const rawName = segments[segments.length - 1].replace(/\.git$/, "");
  const name = rawName.toLowerCase();
  if (!name || name === "." || name === "..") throw failure("Invalid repository name");
  const ownerSegments = segments.slice(0, -1);
  const owner = (ownerSegments.length ? ownerSegments.join("/") : urlObj.hostname).toLowerCase();
  const ref = input.ref || extractedRef || "";
  if (typeof ref !== "string" || ref.length > 200 || ref && !/^[a-zA-Z0-9_./-]+$/.test(ref) || ref.includes("..") || ref.startsWith("/") || ref.endsWith("/")) {
    throw failure("Invalid repository branch");
  }
  const subdirectory = safePath(input.subdirectory || extractedSubdir || "", true);
  return { owner, name, ref, subdirectory, url: raw };
}
async function getDirectorySize(dir) {
  let total = 0;
  async function walk(current) {
    const entries = await fs.readdir(current, { withFileTypes: true });
    for (const entry of entries) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else if (entry.isFile()) {
        const info = await fs.lstat(full);
        total += info.size;
      }
    }
  }
  await walk(dir);
  return total;
}
function mapGitError(stderr) {
  const low = stderr.toLowerCase();
  if (low.includes("could not read username") || low.includes("terminal prompts disabled") || low.includes("authentication failed") || low.includes("permission denied")) {
    return failure("Git repository requires authentication or access is denied; confirm that it is publicly accessible", "error.repo.network");
  }
  if (low.includes("couldn't find remote ref") || low.includes("unknown revision") || low.includes("not found") || low.includes("does not appear to be a git repository")) {
    return failure("Git repository or branch does not exist", "error.repo.network");
  }
  if (low.includes("could not resolve host") || low.includes("connection refused") || low.includes("network is unreachable") || low.includes("timed out") || low.includes("failed to connect")) {
    return failure("Cannot connect to the Git repository; check the network or mirror address", "error.repo.network");
  }
  const line = stderr.trim().split("\n").pop() || "";
  return failure(line ? `Git request failed: ${line}` : "Git request failed; check the network or repository address", "error.repo.network");
}
function killProcessTree(child) {
  if (child.pid) {
    if (process.platform === "win32") {
      try {
        spawn("taskkill", ["/F", "/T", "/PID", String(child.pid)], { stdio: "ignore" });
      } catch {
        child.kill("SIGKILL");
      }
    } else {
      try {
        process.kill(-child.pid, "SIGKILL");
      } catch {
        child.kill("SIGKILL");
      }
    }
  }
}
function runGit(args, cwd, optionsOrTimeout, legacyGitBinary = "git") {
  const options = typeof optionsOrTimeout === "number" ? { timeoutMs: optionsOrTimeout, gitBinary: legacyGitBinary } : optionsOrTimeout;
  const timeoutMs = options.timeoutMs ?? 3e5;
  const gitBinary = options.gitBinary || "git";
  return new Promise((resolve, reject) => {
    const child = spawn(
      gitBinary,
      [
        "-c",
        "protocol.ext.allow=never",
        "-c",
        "core.symlinks=false",
        "-c",
        "core.autocrlf=false",
        // 技能目录层级深时，Windows 默认 260 字符上限会让检出直接失败。
        "-c",
        "core.longpaths=true",
        "-c",
        "advice.detachedHead=false",
        // 只支持公开仓库：禁用凭据助手，避免 Git Credential Manager 弹出账号选择窗口并卡住插件进程。
        "-c",
        "credential.helper=",
        "-c",
        "http.lowSpeedLimit=1000",
        "-c",
        "http.lowSpeedTime=30",
        ...args
      ],
      {
        cwd,
        env: {
          ...process.env,
          GIT_TERMINAL_PROMPT: "0",
          GCM_INTERACTIVE: "never",
          GIT_ASKPASS: "echo",
          LC_ALL: "C",
          LANGUAGE: "C"
        },
        // 只在确实要写规则时才接管 stdin，其余调用保持 ignore。
        stdio: options.input === void 0 ? ["ignore", "pipe", "pipe"] : ["pipe", "pipe", "pipe"],
        detached: process.platform !== "win32"
      }
    );
    let stdout = "";
    let stderr = "";
    let killed = false;
    if (options.input !== void 0 && child.stdin) {
      child.stdin.on("error", () => void 0);
      child.stdin.end(options.input);
    }
    let measuring = false;
    const quota = options.quota;
    const watchdog = quota ? setInterval(() => {
      if (measuring || killed) return;
      measuring = true;
      getDirectorySize(quota.dir).then((size) => {
        measuring = false;
        if (killed || size <= quota.limit) return;
        killed = true;
        killProcessTree(child);
        reject(failure("Temporary repository download is too large (including Git history)", "error.repo.transientTooLarge", { limit: quota.limit, actual: size }));
      }, () => {
        measuring = false;
      });
    }, 800) : void 0;
    const stopWatchdog = () => {
      if (watchdog) clearInterval(watchdog);
    };
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    const timer = setTimeout(() => {
      killed = true;
      stopWatchdog();
      killProcessTree(child);
      reject(failure("Git request timed out; check the network and retry", "error.repo.network"));
    }, timeoutMs);
    child.on("error", (err) => {
      clearTimeout(timer);
      stopWatchdog();
      if (killed) return;
      const code = err?.code;
      if (code === "ENOENT") {
        reject(failure("Git command-line tool not found; install Git and retry", "error.repo.noGit"));
      } else {
        reject(failure(`Cannot start Git: ${err.message}`, "error.repo.network"));
      }
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      stopWatchdog();
      if (killed) return;
      if (code === 0) resolve({ stdout, stderr });
      else reject(mapGitError(stderr || stdout));
    });
  });
}
async function rmWithRetry(target, retries = 10, delay = 50) {
  for (let i = 0; i < retries; i++) {
    try {
      await fs.rm(target, { recursive: true, force: true });
      return;
    } catch (e) {
      const code = e?.code;
      if (i === retries - 1 || code !== "EBUSY" && code !== "EPERM" && code !== "EACCES") throw e;
      await new Promise((r) => setTimeout(r, delay));
    }
  }
}
async function probeGitRemote(repoUrl, options = {}) {
  const timeoutMs = options.timeoutMs ?? 3e4;
  const gitBinary = options.gitBinary || "git";
  try {
    await runGit(["ls-remote", "--heads", "-q", "--", repoUrl], process.cwd(), { timeoutMs, gitBinary });
  } catch (caught) {
    const err = caught;
    if (err?.code === "error.repo.noGit") throw err;
    throw failure(err.message || "Repository is inaccessible or missing; check its address and permissions", "error.repo.network");
  }
}
const SKILL_DOC_SUFFIX = "/SKILL.md";
const EMPTY_CHECKOUT_PATTERN = "/.dsh-skills-manager-empty/**";
function checkoutPatternFor(directory) {
  return `/${directory.replace(/[[\]]/g, "\\$&")}/**`;
}
function skillCheckoutPatterns(paths, subdirectory = "") {
  const collected = [];
  for (const path of paths) {
    if (typeof path !== "string" || !path) continue;
    if (path === "SKILL.md") return null;
    if (!path.endsWith(SKILL_DOC_SUFFIX)) continue;
    const directory = path.slice(0, -SKILL_DOC_SUFFIX.length);
    if (!directory) continue;
    if (subdirectory && directory !== subdirectory && !directory.startsWith(`${subdirectory}/`)) continue;
    safePath(directory);
    collected.push(directory);
  }
  if (!collected.length) return [EMPTY_CHECKOUT_PATTERN];
  const directories = [...new Set(collected)].sort();
  return directories.filter((directory) => !directories.some((other) => other !== directory && directory.startsWith(`${other}/`))).map(checkoutPatternFor);
}
async function listTreePaths(destinationDir, revision, options) {
  const { stdout } = await runGit(["ls-tree", "-r", "-z", "--name-only", "--", revision], destinationDir, options);
  return stdout.split("\0").filter(Boolean);
}
async function clearSparseCheckout(destinationDir, options) {
  for (const key of ["core.sparseCheckout", "core.sparseCheckoutCone"]) {
    await runGit(["config", "--unset-all", key], destinationDir, options).catch(() => void 0);
  }
  await fs.rm(join(destinationDir, ".git", "info", "sparse-checkout"), { force: true }).catch(() => void 0);
}
const DISK_PREFLIGHT_BYTES = 256 << 20;
function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return String(bytes);
  const units = ["B", "KiB", "MiB", "GiB"];
  let value = bytes, unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${unit === 0 || value >= 10 ? Math.round(value) : value.toFixed(1)} ${units[unit]}`;
}
async function ensureDiskSpace(dir, requiredBytes) {
  let free;
  try {
    const stats = await fs.statfs(dir);
    free = Number(stats.bavail) * Number(stats.bsize);
  } catch {
    return;
  }
  if (!Number.isFinite(free) || free >= requiredBytes) return;
  throw failure(`Insufficient disk space (remaining ${formatBytes(free)}; at least ${formatBytes(requiredBytes)})`, "error.repo.disk", { available: free, required: requiredBytes });
}
async function sumTreeBlobBytes(destinationDir, revision, options) {
  const { stdout } = await runGit(["ls-tree", "-r", "-l", "-z", "--", revision], destinationDir, options);
  let total = 0;
  for (const record of stdout.split("\0")) {
    const size = /^\d{6} blob [0-9a-f]{40,64}\s+(\d+)\t/.exec(record);
    if (size) total += Number(size[1]);
  }
  return total;
}
async function fetchGitRepository(repo, destinationDir, options = {}) {
  const maxBytes = options.maxBytes ?? 2 * 1024 * 1024 * 1024;
  const maxTransientBytes = options.maxTransientBytes ?? maxBytes * 2.5;
  const timeoutMs = options.timeoutMs ?? 9e5;
  const deadline = Date.now() + timeoutMs;
  const gitBinary = options.gitBinary || "git";
  const remainingTimeout = () => {
    const remain = deadline - Date.now();
    if (remain <= 0) throw failure("Git request timed out; check the network and retry", "error.repo.network");
    return { timeoutMs: remain, gitBinary, quota: { dir: destinationDir, limit: maxTransientBytes } };
  };
  const repoUrl = repo.url || `https://github.com/${repo.owner}/${repo.name}.git`;
  const ref = repo.ref && repo.ref !== "HEAD" ? repo.ref : "HEAD";
  await fs.mkdir(destinationDir, { recursive: true });
  await ensureDiskSpace(destinationDir, options.diskPreflightBytes ?? Math.min(maxTransientBytes, DISK_PREFLIGHT_BYTES));
  try {
    await runGit(["init", "-q"], destinationDir, remainingTimeout());
    await runGit(["remote", "add", "origin", repoUrl], destinationDir, remainingTimeout());
    const refsToTry = ref === "HEAD" ? ["HEAD"] : [`refs/heads/${ref}`, `refs/tags/${ref}`, ref];
    let fetched = false;
    let filtered = false;
    let lastError;
    for (const r of refsToTry) {
      try {
        await runGit(["fetch", "--progress", "--depth", "1", "--no-tags", "--filter=blob:none", "--", "origin", r], destinationDir, remainingTimeout());
        fetched = true;
        filtered = true;
        break;
      } catch (err) {
        lastError = err;
        try {
          await runGit(["fetch", "--progress", "--depth", "1", "--no-tags", "--", "origin", r], destinationDir, remainingTimeout());
          fetched = true;
          break;
        } catch (err2) {
          lastError = err2;
          if (r === refsToTry[refsToTry.length - 1]) {
            try {
              await runGit(["fetch", "--progress", "--no-tags", "--", "origin", r], destinationDir, remainingTimeout());
              fetched = true;
            } catch {
              throw err2;
            }
          }
        }
      }
    }
    if (!fetched) throw lastError || failure("Git branch or tag does not exist", "error.repo.network");
    const { stdout: commitOut } = await runGit(["rev-parse", "FETCH_HEAD^{commit}"], destinationDir, remainingTimeout());
    const commit = commitOut.trim();
    if (!filtered) {
      const bytes = await sumTreeBlobBytes(destinationDir, "FETCH_HEAD", remainingTimeout());
      if (bytes > maxBytes) throw failure("Repository size limit exceeded", "error.repo.tooLarge", { limit: maxBytes, actual: bytes });
    }
    const patterns = skillCheckoutPatterns(await listTreePaths(destinationDir, "FETCH_HEAD", remainingTimeout()), repo.subdirectory);
    if (patterns) {
      try {
        await runGit(["sparse-checkout", "set", "--no-cone", "--stdin"], destinationDir, { ...remainingTimeout(), input: `${patterns.join("\n")}
` });
      } catch (err) {
        const code = err?.code;
        if (code === "error.repo.noGit" || code === "error.repo.network" || code === "error.repo.transientTooLarge") throw err;
        await clearSparseCheckout(destinationDir, remainingTimeout());
      }
    }
    await runGit(["checkout", "-q", "FETCH_HEAD"], destinationDir, remainingTimeout());
    const rawSize = await getDirectorySize(destinationDir);
    if (rawSize > maxTransientBytes) {
      throw failure("Temporary repository download is too large (including Git history)", "error.repo.transientTooLarge", { limit: maxTransientBytes, actual: rawSize });
    }
    await rmWithRetry(join(destinationDir, ".git"));
    const totalSize = await getDirectorySize(destinationDir);
    if (totalSize > maxBytes) {
      throw failure("Repository size limit exceeded", "error.repo.tooLarge", { limit: maxBytes, actual: totalSize });
    }
    return { commit };
  } catch (err) {
    await rmWithRetry(destinationDir).catch(() => void 0);
    throw err;
  }
}
export {
  fetchGitRepository,
  getDirectorySize,
  parseGitUrl,
  probeGitRemote,
  skillCheckoutPatterns
};
