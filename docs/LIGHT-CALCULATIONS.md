# Light measurements and recurring windows

The controls do arithmetic on user-supplied numbers. They do not measure light directly or recommend plant exposures.

## Daily light integral

Enter average photosynthetic photon flux density in µmol/m²/s and duration in hours. Convert hours to seconds and micromoles to moles: `PPFD × hours × 3600 / 1,000,000`. The total is displayed to two decimals. Native values remain numerically meaningful when the decorative beam changes. Invalid values are rejected; a previous valid result is not a measurement of invalid fields.

| Input | Converted value |
| --- | --- |
| 250 µmol/m²/s over 12 hours | 10.80 mol/m² |
| 250 µmol/m²/s over 1.5 hours | 1.35 mol/m² |
| Any supported reading over zero hours | 0.00 mol/m² |

## Compare windows on a recurring clock

Use HH:MM. Earlier end means crossing midnight; equal endpoints mean zero, not all day. Overlap counts common minutes from both segments on a recurring 24-hour dial. The calculation knows no date, zone, DST or local sunset.

| Measured | Target | Common minutes |
| --- | --- | --- |
| 07:30–18:00 | 08:00–20:00 | 600 |
| 22:00–06:00 | 04:00–23:00 | 180 |
| 08:00–08:00 | 08:00–10:00 | 0 |

See [API](INTERACTION.md) for exact input shapes and [Limitations](../DISCLAIMER.md) before using measurements in a consuming application.
