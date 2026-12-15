# Contributing

Read the [Code of Conduct](CODE_OF_CONDUCT.md), [Architecture](docs/ARCHITECTURE.md) and [Calculation guide](docs/LIGHT-CALCULATIONS.md). Work in the single leaf involved and maintain exact host state and artwork separation. Don't use a color or animation pose as the source of occupancy or math.

| Change | Verify |
| --- | --- |
| Bench move | Preview, Escape/cancel, distinct destination, and exactly one event on commit |
| Daily light conversion | Correct units, rounding only on display, rejected field values |
| Clock comparison | Midnight wrap, zero on equal endpoints, known overlap minutes |
| Motion/asset | Original source and reduced-motion parity; no outside code or media unless deliberately justified |
| Docs/installation | Relative links and staged paths, independent offline import and license |

Run [Verification](docs/VERIFICATION.md), show how the behavior was observed and list missing checks. Use one changed file per meaningful commit while finishing the full change. Preserve stable releases, original notices and unique work. Use [Support](SUPPORT.md) for ordinary issues and [Security](SECURITY.md) for sensitive ones.
