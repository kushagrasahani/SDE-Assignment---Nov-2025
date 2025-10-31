/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if(!ranges || ranges.length === 0) return [];
  if(ranges.length === 1){
    return [[...ranges[0]]];
  }
  const sortedArray = ranges.slice().sort((a,b) => a[0] - b[0]);
  const mergeArray = [];
  let currArray = [...sortedArray[0]];
  for(let i=1; i<sortedArray.length; i++){
    const next = sortedArray[i];
    const diff = next[0] - currArray[1];
    if(diff <= threshold){
      currArray[1] = Math.max(currArray[1], next[1]);
    }
    else {
      mergeArray.push(currArray);
      currArray = [...next];
    }
  }
  mergeArray.push(currArray);
  return mergeArray;
}
module.exports = {
	mergeTimeRanges
}