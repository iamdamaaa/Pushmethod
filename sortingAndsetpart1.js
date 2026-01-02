function tambahkanGrade(data) {
  let hasil = [];

  for (let i = 0; i < data.length; i++) {
    let grade = "";
    let score = data[i].score;

    if (score >= 85 && score <= 100) {
      grade = "A";
    } else if (score >= 70 && score <= 84) {
      grade = "B";
    } else if (score >= 55 && score <= 69) {
      grade = "C";
    } else if (score >= 40 && score <= 54) {
      grade = "D";
    } else {
      grade = "E";
    }

    hasil.push({
      name: data[i].name,
      score: score,
      grade: grade
    });
  }

  return hasil;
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
console.log(tambahkanGrade(pendaftar));
