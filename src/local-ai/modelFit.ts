/** Transparent memory-budget arithmetic for dense inference. No device discovery or model execution. */
export type FitInput = { parametersB: number; bits: number; availableGiB: number; overheadGiB: number }
export function estimateFit(input: FitInput) {
  const values = [input.parametersB, input.bits, input.availableGiB, input.overheadGiB]
  if (!values.every(Number.isFinite) || input.parametersB <= 0 || input.bits <= 0 || input.availableGiB <= 0 || input.overheadGiB < 0) throw new RangeError('Invalid memory estimate input')
  const weightsGiB = input.parametersB * 1e9 * input.bits / 8 / 2**30
  // 15% illustrative allowance for mixed precision/metadata. Actual files differ.
  const weightAllowanceGiB = weightsGiB * 0.15
  const estimateGiB = weightsGiB + weightAllowanceGiB + input.overheadGiB
  const headroomGiB = input.availableGiB - estimateGiB
  const status = headroomGiB < 0 ? 'exceeds' : headroomGiB < Math.max(1, input.availableGiB * .15) ? 'tight' : 'room'
  return { weightsGiB, weightAllowanceGiB, estimateGiB, headroomGiB, status }
}
