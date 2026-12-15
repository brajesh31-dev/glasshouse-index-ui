# Architecture

Independent ES modules own shadow DOM and self-contained art. Bench Ledger separates committed occupancy from pending moves; only Commit dispatches a change. Its SVG layers roof mullions, engraved surfaces, feet, soft shadows, three different plant specimens, a destination marker and a moving translucent pane. The motion takes up before travel, glides and reveals the destination; reduced mode preserves the marker and skips transit.


## Layered movement and committed ledger

```mermaid
flowchart LR
  C[Committed occupancy] --> P[Preview against empty destinations]
  P --> D[Pending pane and marker]
  D -->|commit| C
  D -->|cancel or new field| R[Discard draft]
  C -->|effective commit| H[Host event and summary]
  M[Entered light or window values] --> N[Independent numeric outputs]
```

A pane transition never grants permission or records a move by itself. Native selection and text remain operational with reduced motion. The two optics tools normalize and compute before drawing; they are independent from occupancy. The [bench planner](../examples/bench-planner/index.html) mirrors committed occupancy and a valid light calculation without linking to physical systems. See [Interaction](INTERACTION.md) and [Light calculations](LIGHT-CALCULATIONS.md).
