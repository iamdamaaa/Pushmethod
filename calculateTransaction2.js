function totalPendapatan(transactions) {
  let total = 0;

  for (let i = 0; i < transactions.length; i++) {
    total += transactions[i].jumlah * transactions[i].harga;
  }

  return total;
}

function produkTerlaris(transactions) {
  let produkCount = {};

  for (let i = 0; i < transactions.length; i++) {
    const produk = transactions[i].produk;
    const jumlah = transactions[i].jumlah;

    if (produkCount[produk] === undefined) {
      produkCount[produk] = jumlah;
    } else {
      produkCount[produk] += jumlah;
    }
  }

  let terlaris = "";
  let maxJumlah = 0;

  for (let produk in produkCount) {
    if (produkCount[produk] > maxJumlah) {
      maxJumlah = produkCount[produk];
      terlaris = produk;
    }
  }

  return terlaris;
}

function rataRataHarga(transactions) {
  let totalHarga = 0;
  let totalProduk = 0;

  for (let i = 0; i < transactions.length; i++) {
    totalHarga += transactions[i].harga * transactions[i].jumlah;
    totalProduk += transactions[i].jumlah;
  }

  return totalHarga / totalProduk;
}

// CASE VALUE
const transactions = [
  { tanggal: "2023-01-05", produk: "Baju", jumlah: 5, harga: 150000 },
  { tanggal: "2023-01-10", produk: "Celana", jumlah: 3, harga: 200000 },
  { tanggal: "2023-02-15", produk: "Baju", jumlah: 2, harga: 150000 },
  { tanggal: "2023-03-20", produk: "Sepatu", jumlah: 4, harga: 300000 },
  { tanggal: "2023-03-22", produk: "Topi", jumlah: 6, harga: 50000 },
  { tanggal: "2023-04-10", produk: "Celana", jumlah: 2, harga: 200000 },
  { tanggal: "2023-04-15", produk: "Baju", jumlah: 3, harga: 150000 },
  { tanggal: "2023-05-05", produk: "Sepatu", jumlah: 1, harga: 300000 },
  { tanggal: "2023-05-10", produk: "Topi", jumlah: 4, harga: 50000 },
  { tanggal: "2023-06-15", produk: "Celana", jumlah: 5, harga: 200000 }
];

// TEST CASE
console.log("Total Pendapatan :", totalPendapatan(transactions));
console.log("Produk Terlaris :", produkTerlaris(transactions));
console.log("Rata-rata Harga Produk :", rataRataHarga(transactions));
