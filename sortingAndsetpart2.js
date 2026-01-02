function tentukanKelulusan(data) {
  let zona = { A: [], B: [], C: [] };
  let lulus = [];
  let tidakLulus = [];

  // Salin data ke array baru
  let pendaftar = [];
  for (let i = 0; i < data.length; i++) {
    pendaftar[i] = data[i];
  }

    // Sorting manual (descending)
  for (let i = 0; i < pendaftar.length - 1; i++) {
    for (let j = i + 1; j < pendaftar.length; j++) {
      if (pendaftar[i].score < pendaftar[j].score) {
        let temp = pendaftar[i];
        pendaftar[i] = pendaftar[j];
        pendaftar[j] = temp;
      }
    }
  }

      // Menentukan zona & kelulusan
  for (let i = 0; i < pendaftar.length; i++) {
    if (zona.A.length < 4) {
      zona.A.push(pendaftar[i].name);
      lulus.push(pendaftar[i]);
    } else if (zona.B.length < 4) {
      zona.B.push(pendaftar[i].name);
      lulus.push(pendaftar[i]);
    } else if (zona.C.length < 4) {
      zona.C.push(pendaftar[i].name);
      lulus.push(pendaftar[i]);
    } else {
      tidakLulus.push(pendaftar[i]);
    }
  }

    return {
    pendaftar_lulus: lulus,
    pendaftar_tidak_lulus: tidakLulus,
    zona: zona
  };
}

// CASE VALUE
const pendaftar = [
  { name: "Andi", score: 85 },
  { name: "Budi", score: 70 },
  { name: "Citra", score: 92 },
  { name: "Dewi", score: 78 },
  { name: "Eko", score: 60 },
  { name: "Fika", score: 88 },
  { name: "Gita", score: 75 },
  { name: "Hendra", score: 81 },
  { name: "Indra", score: 67 },
  { name: "Joko", score: 94 },
  { name: "Krisna", score: 72 },
  { name: "Lia", score: 89 },
  { name: "Mira", score: 63 },
  { name: "Nanda", score: 77 },
  { name: "Oscar", score: 83 }
];

// TEST CASE
console.log(tentukanKelulusan(pendaftar));














