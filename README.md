# Glasshouse Index UI

![Actual browser capture of the original translucent pane moving between an occupied bench and a marked destination](docs/visuals/pane-study.png)

**Three independent tools for an illustrated glasshouse notebook.** Preview a specimen transfer before it changes the ledger, convert an entered average light reading to an accumulated total, or compare two recurring clock windows. The original glazed roof, etched benches and moving pane remain decorative; real state is always available as text.

[![Live studio](https://img.shields.io/badge/GitHub%20Pages-glasshouse-527f72)](https://brajesh31-dev.github.io/glasshouse-index-ui/) [![GitHub release](https://img.shields.io/github/v/release/brajesh31-dev/glasshouse-index-ui)](https://github.com/brajesh31-dev/glasshouse-index-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-9caa77)](LICENSE)

## Contents

- [🌿 Instrument rack](#instrument-rack)
- [⚡ Try locally](#try-locally)
- [🪟 State and motion](#state-and-motion)
- [📦 Install and verify](#install-and-verify)
- [License and community](#license-and-community)

## Instrument rack

| Control | Job | Standalone |
| --- | --- | --- |
| Bench Ledger | Preview a fictional transfer, commit it or cancel without modifying the ledger | [Open the ledger](bench-ledger/index.html) |
| Daily Light Integral | Convert measured PPFD and duration to mol/m² | [Open the lens](light-integral/index.html) |
| Day Window | Compare recurring local-clock windows, including midnight wrap | [Open the comparison](day-window/index.html) |

## Try locally

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/ and follow the [quickstart](QUICKSTART.md). The [bench planner example](examples/bench-planner/index.html) shows a host updating its summary after Commit, saving nothing on Preview or Cancel, and reading an entered light measurement independently. It never submits or stores data.

## State and motion

Each control registers independently and owns its art and native inputs. The motion study above is a rendered browser capture, not a photo of a real greenhouse. The pane takes up before moving across the selected benches, and the destination stays marked when motion is reduced. The ledger value changes only on commit. For the two calculation controls, decorative light fields don't define values. Read [Interaction and API](docs/INTERACTION.md), [Architecture](docs/ARCHITECTURE.md) and [Light calculations](docs/LIGHT-CALCULATIONS.md).

## Install and verify

| Channel | Use |
| --- | --- |
| Pages | Moving gallery identified by its exact `version.json` |
| GitHub release v1.0.0 | Existing source ZIP plus four tarballs and SHA-256 manifest |
| GitHub Packages | Pinned scope with authenticated access; umbrella and three leaves |
| Tag-backed delivery | Original verified versioned browser paths, separate from Pages |
| Offline | Verify tagged archive or pack local source and check its isolated registration |

No runtime dependency is required. Read [Integration](docs/INTEGRATION.md) and [Verification](docs/VERIFICATION.md) for tests and release boundaries. Public npm is separate from the scoped GitHub registry.

## License and community

Original code and artwork by [Brajesh Kumar](AUTHORS.md) under [MIT](LICENSE); retain [Notice](NOTICE). The [docs index](docs/README.md) links [Accessibility](ACCESSIBILITY.md), [Privacy](PRIVACY.md), [Limitations](DISCLAIMER.md), [Support](SUPPORT.md), [Contributing](CONTRIBUTING.md), and the [Code of Conduct](CODE_OF_CONDUCT.md). Use [Security](SECURITY.md) for private reports.
