# Liu Hui’s Key Algorithmic Innovations

## 1. Circle Measurement and π Approximation
- **Method**: Inscribed regular polygons, doubling sides iteratively.
- **384-gon**: Area ≈ 314/100 → π ≈ 157/50 = 3.14
- **3072-gon**: Area ≈ 31416/10000 → π ≈ 3927/1250 = 3.1416
- **Principle**: “Cut the circle repeatedly; the finer the cut, the closer to truth.”

## 2. Root Extraction Beyond Fractions
- Original *Nine Chapters* stopped at `√N = a + r/b`.
- Liu Hui continued: `√N ≈ a + r₁/10 + r₂/100 + ...` (decimal expansion).
- Example: √2 ≈ 1.4142...

## 3. Equation-Solving Methods
### Mutual Multiplication Elimination (互乘相消法)
- For systems like:
  ```
  a₁x + b₁y = c₁
  a₂x + b₂y = c₂
  ```
- Multiply first eq. by `a₂`, second by `a₁`, subtract to eliminate `x`.

### Constant-Term Elimination (消去常数项法)
- Used when constants share common factors; subtract scaled equations to zero out constants first.

## 4. Arithmetic Series in Excess-Deficit Problems
- For problems involving uniform gradients (e.g., stacked logs, sloped walls), sum = (first + last) × count / 2.
- Liu Hui derived this geometrically via trapezoid area decomposition.

## 5. Inscribed Circle in Right Triangle
- Diameter `d = (a + b - c)`, where `c` is hypotenuse.
- Derived from area = r × s (inradius × semiperimeter).