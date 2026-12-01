# English Skills Manager distribution

The December 1, 2026 build tracks upstream [1.5.7](https://github.com/MichengAI/dsh-skills-manager/tree/fec8c690a900631db0a5cfa10faae18dbbe826ca). English covers the plugin UI, new category ordering controls, server errors, skill instructions and extension metadata. The localized build preserves format parsers, stored identifiers and manual-invocation aliases.

[Download the English package](https://github.com/DSH-Extensions-list/dsh-skills-manager/releases/tag/v1.5.7-english.20261201.1), then add its local archive path in the DSH Plugins page. The npm installation examples in the upstream guide install the upstream build.

| Package | Digest |
| --- | --- |
| Official npm archive, SHA-512 (base64) | `WORoqsiJyYCtoFKmc84qYMHORRxgD0qr8Xya/ki51CcDyHD/OUEMyUHompcwlQbckShAlZn8GhVy2gWcFD9EUg==` |
| English release archive, SHA-256 | `9a85a6510f5461997d19ec85bd912a3c755a3946b53b417f8d18d9cb47febab6` |

The packaged host module imports under Node 24. Thirty upstream category, symlink/junction, catalog state and catalog lifecycle tests passed on Windows. The catalog cleanup test used the English equivalent of its expected error text. The full upstream development test suite requires its source checkout.
