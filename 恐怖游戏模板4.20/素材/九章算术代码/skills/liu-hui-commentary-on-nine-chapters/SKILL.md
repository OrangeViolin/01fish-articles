---
name: Liu Hui's Commentary on The Nine Chapters
description: Applies Liu Hui's annotation principles, algorithmic improvements, and theoretical contributions to problems from The Nine Chapters on the Mathematical Art. Use this skill when analyzing or reconstructing Liu Hui’s methods for circle measurement, root extraction, linear equation solving, or surveying via the Chongcha (Double Difference) technique—specifically for sections he annotated.
---

# Liu Hui's Commentary on The Nine Chapters

## When to Use This Skill
Use this skill **only** when:
- Working with problems from *The Nine Chapters on the Mathematical Art* that were annotated by Liu Hui (circa 263 CE);
- Seeking to understand or apply his theoretical clarifications, algorithmic refinements, or new solution methods;
- Reconstructing ancient Chinese geometric-algebraic reasoning or surveying techniques like Chongcha;
- Improving computational precision using Liu Hui’s approaches (e.g., decimal approximations for irrational roots, refined π values).

Do **not** use for non-geometric/non-algebraic problems or chapters not covered in Liu Hui’s commentary.

## Core Procedures

### 1. Apply Liu Hui’s Annotation Principles
- **Clarify theory with words (“析理以辞”)**: Explain the mathematical rationale behind each step, not just the procedure.
- **Illustrate decomposition with diagrams (“解体用图”)**: Use geometric figures to visualize spatial relationships and transformations.
- Aim for **“concise yet complete, clear yet thorough”** exposition so the reader grasps the core logic (“思过半矣”).

### 2. Improve Algorithmic Precision
- **For circle problems**: Replace π = 3 with Liu Hui’s refined approximations:
  - 157/50 (≈3.14) from a 384-gon,
  - 3927/1250 (≈3.1416) from a 3072-gon.
- **For square/cube root extraction**: When roots are incommensurable, continue the process to obtain decimal (十进分数) approximations instead of stopping at fractional remainders.

### 3. Apply Liu Hui’s Novel Solution Methods
- **Linear equations**: Use “mutual multiplication elimination” (互乘相消法) or “constant-term elimination” (消去常数项法) as appropriate.
- **Excess and deficit problems**: Apply the “arithmetic series summation method” (等差级数求积法).
- **Right triangle problems**: Use the inscribed circle diameter formula where applicable.

### 4. Execute Chongcha (Double Difference) Surveying
When measuring inaccessible heights, depths, or distances:
1. Set up two gnomons (表) of equal height (typically 8 chi) at a known distance apart.
2. Measure their noon shadow lengths on the same day.
3. Compute the “shadow difference” (景差 = |shadow₁ − shadow₂|).
4. Calculate:
   - Height of object: `(gnomon height × distance between gnomons) ÷ shadow difference + gnomon height`
   - Horizontal distance to object base: `(south gnomon shadow × gnomon spacing) ÷ shadow difference`
5. Use Pythagoras to find slant distance.
6. For diameter estimation (e.g., sun), apply proportional sighting with a calibrated tube or arrow.

Follow Liu Hui’s generalization: “For height, use double gnomons; for depth, stacked rectangles; for isolated objects, triple sightings; for complex layouts, quadruple sightings.”

### 5. Contextualize Historically
Confirm the problem falls within Liu Hui’s 263 CE commentary scope. His additions include the *Chongcha* appendix and theoretical reorganizations of original chapters.