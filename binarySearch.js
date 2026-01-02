function cariValueIndeks(array, target) {

  // 1. Salin array (agar data asli tidak berubah)
  let arr = [];
  for (let i = 0; i < array.length; i++) {
    arr[i] = array[i];
  }

  // 2. Sorting manual (ascending - bubble sort)
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }

  // 3. Binary Search Rekursif
  function binarySearch(left, right) {
    if (left > right) {
      return -1;
    }

    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] > target) {
      return binarySearch(left, mid - 1);
    } else {
      return binarySearch(mid + 1, right);
    }
  }

  return binarySearch(0, arr.length - 1);
}

// CASE VALUE
const array = [3, 8, 1, 9, 4, 6, 4, 2, 8, 4, 1, 6, 2, 3, 7, 3];

// TEST CASE 
console.log('Indeks elemen 6 adalah : ', cariValueIndeks(array, 6));
console.log('Indeks elemen 8 adalah : ', cariValueIndeks(array, 8));
console.log('Indeks elemen 3 adalah : ', cariValueIndeks(array, 3));
console.log('Indeks elemen 4 adalah : ', cariValueIndeks(array, 4));
