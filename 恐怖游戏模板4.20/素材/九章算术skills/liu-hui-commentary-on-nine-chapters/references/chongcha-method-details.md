# Detailed Chongcha (重差) Methodology

## Core Setup
- Two vertical gnomons (表), each 8 chi tall.
- Placed on level ground, distance `D` apart (e.g., north-south alignment).
- Simultaneous noon shadow measurements: `S₁` (north), `S₂` (south).

## Key Formulas
1. **Shadow Difference**: `ΔS = |S₁ - S₂|`
2. **Height of Celestial/Object (H)**:
   ```
   H = (8 × D) / ΔS + 8
   ```
3. **Distance from South Gnomon to Nadir Point (X)**:
   ```
   X = (S₂ × D) / ΔS
   ```
4. **Slant Distance (L)**:
   ```
   L = √(H² + X²)
   ```
5. **Diameter Estimation**:
   - Use a sighting tube of length `l` and aperture `d`.
   - When the sun exactly fills the aperture, sun diameter `D_sun` satisfies:
     ```
     D_sun / L = d / l  →  D_sun = (d × L) / l
     ```

## Generalization Principle
Liu Hui states: “度高者重表，测深者累矩，孤离者三望，离而又旁求者四望.”
- **Double gnomons (重表)**: standard for height.
- **Stacked rectangles (累矩)**: for wells or pits (depth via repeated right triangles).
- **Triple sighting (三望)**: for isolated mountains/islands.
- **Quadruple sighting (四望)**: for objects requiring lateral offset corrections.

## Historical Note
This method appears in Liu Hui’s *Haidao Suanjing* (Sea Island Mathematical Manual), originally appended as *Chongcha* to *The Nine Chapters*.