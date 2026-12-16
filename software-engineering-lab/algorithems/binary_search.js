function binary_search(arr, item) {
  let low = 0;
  let high = arr.length - 1;

  while (high >= low) {
    let mid = Math.floor((low + high) / 2);
    let guss = arr[mid];
    if (guss === item) return `the item in ${mid} order`;
    if (guss > item) {
      high = mid - 1;
    }
    if (guss < item) {
      low = mid + 1;
    }
  }
  return null;
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let item = 11;

console.log(binary_search(arr, item));
