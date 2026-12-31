const MB_PER_GB = 1000;

function checkAmount(value, name, minimum = 0) {
  if (!Number.isFinite(value) || value < minimum || value > Number.MAX_SAFE_INTEGER) {
    throw new RangeError(name + ' must be between ' + minimum + ' and ' + Number.MAX_SAFE_INTEGER);
  }
}

function estimateCount(gigabytes, averageMB, round) {
  checkAmount(gigabytes, 'Storage in GB');
  checkAmount(averageMB, 'Average photo size in MB', 0.001);

  const ratio = gigabytes * MB_PER_GB / averageMB;
  // Correct floating-point noise at whole-photo boundaries, e.g. 9 / 0.036.
  const tolerance = Math.min(ratio * Number.EPSILON * 2, 1e-7);
  const nearest = Math.round(ratio);
  const adjusted = Math.abs(ratio - nearest) <= tolerance ? nearest : ratio;
  const count = round(adjusted);
  if (!Number.isSafeInteger(count)) {
    throw new RangeError('Estimated photo count is too large');
  }
  return count;
}

export function photosThatFit(freeGB, averageMB) {
  return estimateCount(freeGB, averageMB, Math.floor);
}

export function photosToRemove(targetGB, averageMB) {
  const count = estimateCount(targetGB, averageMB, Math.ceil);
  return targetGB > 0 ? Math.max(1, count) : 0;
}

export function storageMB(photoCount, averageMB) {
  if (!Number.isSafeInteger(photoCount) || photoCount < 0) {
    throw new RangeError('Photo count must be a nonnegative safe integer');
  }
  checkAmount(averageMB, 'Average photo size in MB', 0.001);
  const total = photoCount * averageMB;
  checkAmount(total, 'Estimated size in MB');
  return total;
}
