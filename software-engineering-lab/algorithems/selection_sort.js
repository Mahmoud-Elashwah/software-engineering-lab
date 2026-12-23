function ndSmallest(arr) {
  let smallestIndex = 0;
  let smallest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
      smallestIndex = i;
    }
  }
  return smallestIndex;
}

function selectionSort(arr) {
  let newarr = [];
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let smallest = ndSmallest(arr);
    newarr.push(arr.splice(smallest, 1)[0]);
  }
  return newarr;
}

const arr = [5, 3, 6, 2, 10];
console.log(selectionSort(arr));
