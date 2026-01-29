const linearSearch = (array, target) => {
  array;

  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i;
    }
  }

  return -1;
};

// console.log(linearSearch([3, 8, 1, 7, 5], 7));

const appendAndCount = (arr1, arr2) => {
  for (const val in arr2) {
    arr1.push(val);
  }

  return arr1.length;
};

// console.log(appendAndCount([10, 20], [30, 40, 50]));

const insertAt = (arr, index, value) => {
  arr.push(null);
  for (let i = arr.length - 1; i > index; i--) {
    arr[i] = arr[i - 1];
  }
  arr[index] = value;
  return arr;
};

// console.log(insertAt([1, 2, 3, 4, 5], 2, 8));

const deleteAt = (arr, index) => {
  for (let i = index; i < arr.length; i++) {
    arr[i] = arr[i + 1];
  }
  arr.pop();
  return arr;
};

// console.log(deleteAt([10, 20, 30, 40, 50], 2));

const findMaximum = (array) => {
  if (array.length === 0) return undefined;
  let max = array[0];

  for (let i = 1; i < array.length; i++) {
    if (array[i] > max) {
      max = array[i];
    }
  }

  return max;
};

// console.log(findMax([3, 1, 4, 1, 5]));
// console.log(findMax([-10, -3, -7, -1]));
// console.log(findMax([42]));

const countOccurrences = (nums, target) => {
  let map = new Map();

  for (let i = 0; i < nums.length; i++) {
    if (map.has(nums[i])) {
      map.set(nums[i], map.get(nums[i]) + 1);
    } else {
      map.set(nums[i], 1);
    }
  }

  return map.get(target) || 0;
};

// console.log(countOccurrences([1, 2, 3, 2, 4, 2], 2));
// console.log(countOccurrences([5, 5, 5, 5], 5));
// console.log(countOccurrences([1, 2, 3], 7));

const removeElement = (nums, target) => {
  let output = [];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== target) {
      output.push(nums[i]);
    }
  }

  return output;
};

// console.log(removeElement([1, 2, 3, 2, 4, 2], 2));
// console.log(removeElement([5, 5, 5], 5));
// console.log(removeElement([1, 2, 3], 7));

const mergeSortedArrays = (arr1, arr2) => {
  let i = 0;
  let j = 0;
  let output = [];

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] <= arr2[j]) {
      output.push(arr1[i]);
      i++;
    } else {
      output.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    output.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    output.push(arr2[j]);
    j++;
  }

  return output;
};

// console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));

const rotateArray = (nums, k) => {
  let n = nums.length;

  if (n === 0 || k === 0) return nums;

  let slice = k % n;

  return nums.slice(n - slice, n).concat(nums.slice(0, n - slice));
};

// console.log(rotateArray([1, 2, 3, 4, 5], 2));
// console.log(rotateArray([1, 2, 3], 4));
// console.log(rotateArray([1, 2, 3, 4], 0));
