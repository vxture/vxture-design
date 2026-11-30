/** Resolve a preference within the owning family's declared scale. */
export function shiftStep(steps, base, direction = 0) {
  if (
    !Array.isArray(steps) ||
    !steps.length ||
    new Set(steps).size !== steps.length
  )
    throw new Error("A preference scale must be nonempty and unique");
  const index = steps.indexOf(base);
  if (index < 0) throw new Error(`Unsupported default step: ${base}`);
  if (![-1, 0, 1].includes(direction))
    throw new Error(`Unsupported preference direction: ${direction}`);
  return steps[Math.max(0, Math.min(steps.length - 1, index + direction))];
}
