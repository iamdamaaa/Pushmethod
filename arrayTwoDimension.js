function nilaiRataRataSiswa(data, nama) {
  for (let i = 0; i < data.length; i++) {
    if (data[i][0] === nama) {
      let total = 0;
      let jumlahMapel = data[i].length - 1;

      for (let j = 1; j < data[i].length; j++) {
        total += data[i][j];
      }

      return total / jumlahMapel;
    }
  }
  return null; // jika siswa tidak ditemukan
}

function nilaiRataRataMataPelajaran(data, mapelIndex) {
  let total = 0;

  for (let i = 0; i < data.length; i++) {
    total += data[i][mapelIndex];
  }

  return total / data.length;
}

function nilaiTertinggiMataPelajaran(data, mapelIndex) {
  let max = data[0][mapelIndex];

  for (let i = 1; i < data.length; i++) {
    if (data[i][mapelIndex] > max) {
      max = data[i][mapelIndex];
    }
  }

  return max;
}

// CASE VALUE
const dataNilai = [
  ["Alice", 85, 90, 78],
  ["Bob", 92, 88, 95],
  ["Carol", 78, 80, 85],
  ["David", 65, 75, 70],
  ["Eve", 88, 82, 90]
];

// TEST CASE
console.log(nilaiRataRataSiswa(dataNilai, 'David'));      // 70
console.log(nilaiRataRataMataPelajaran(dataNilai, 2));   // 83
console.log(nilaiTertinggiMataPelajaran(dataNilai, 3));  // 95
