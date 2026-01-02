function totalSaldo(transactions) {
  let saldo = 0;

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].jenis === "debit") {
      saldo += transactions[i].jumlah;
    } else if (transactions[i].jenis === "kredit") {
      saldo -= transactions[i].jumlah;
    }
  }

  return saldo;
}

function transaksiTerbanyak(transactions) {
  let debitCount = 0;
  let kreditCount = 0;

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].jenis === "debit") {
      debitCount++;
    } else if (transactions[i].jenis === "kredit") {
      kreditCount++;
    }
  }

  return debitCount > kreditCount ? "debit" : "kredit";
}

function totalTransaksiBulan(transactions, targetBulan) {
  let total = 0;

  const bulanMap = {
    Januari: "01",
    Februari: "02",
    Maret: "03",
    April: "04",
    Mei: "05",
    Juni: "06",
    Juli: "07",
    Agustus: "08",
    September: "09",
    Oktober: "10",
    November: "11",
    Desember: "12",
  };

  const targetKodeBulan = bulanMap[targetBulan];

  for (let i = 0; i < transactions.length; i++) {
    const bulanTransaksi = transactions[i].tanggal.split("-")[1];

    if (bulanTransaksi === targetKodeBulan) {
      total += transactions[i].jumlah;
    }
  }

  return total;
}

// CASE VALUE
const transactions = [
  { tanggal: "2023-01-05", jumlah: 200, jenis: "debit" },
  { tanggal: "2023-01-10", jumlah: 100, jenis: "kredit" },
  { tanggal: "2023-02-15", jumlah: 150, jenis: "debit" },
  { tanggal: "2023-03-20", jumlah: 300, jenis: "kredit" },
  { tanggal: "2023-03-22", jumlah: 50, jenis: "debit" },
  { tanggal: "2023-04-10", jumlah: 200, jenis: "kredit" },
  { tanggal: "2023-04-15", jumlah: 100, jenis: "debit" },
  { tanggal: "2023-05-05", jumlah: 150, jenis: "kredit" },
  { tanggal: "2023-05-10", jumlah: 120, jenis: "debit" },
  { tanggal: "2023-06-15", jumlah: 180, jenis: "kredit" },
];

// TEST CASE
console.log("Total Saldo Akhir :", totalSaldo(transactions));
console.log("Transaksi Terbanyak :", transaksiTerbanyak(transactions));
console.log("Total Transaksi Januari :", totalTransaksiBulan(transactions, "Januari"));
