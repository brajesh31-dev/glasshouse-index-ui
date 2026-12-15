# API

Bench Ledger value is {fern,moss,orchid}, with unique values from A1, A2, B1, B2, C1, C2. Preview creates a draft only; Commit applies it; Cancel or Escape discards it. Choosing another field discards the stale draft. Setters reject invalid state.

Daily Light Integral setter: [average PPFD in µmol/m²/s, duration in hours]. Calculation is PPFD × hours × 3600 ÷ 1,000,000. It converts measurements; it does not recommend exposure or ensure plant health.

Day Window setter: [measuredStart, measuredEnd, targetStart, targetEnd] in HH:MM. Earlier end wraps through midnight; equal endpoints mean empty. Intersections are minutes on a recurring local 24-hour dial, not zone-aware sunrise, astronomical daylight, or DST.

All valid user changes emit bubbling, composed glasshouse-change with a fresh snapshot. Programmatic changes are silent.
