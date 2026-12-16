function binary_search(nums, target) {
  let low = 0;
  let high = nums.length - 1;

  while (high >= low) {
    let mid = Math.floor((low + high) / 2);
    let guss = nums[mid];
    if (guss === target) return mid;
    if (guss > target) {
      high = mid - 1;
    }
    if (guss < target) {
      low = mid + 1;
    }
  }
  return -1;
}

const nums = [1, 3, 5, 6, 8];
const target = 2;

console.log(binary_search(nums, target));
