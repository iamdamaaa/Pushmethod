function cariKataKombinasi(string) {
  let hasil = [];
  let chars = string.split("");

  function permute(arr, index) {
    if (index === arr.length) {
      let kata = arr.join("");
      // cek unik manual
      let sudahAda = false;
      for (let i = 0; i < hasil.length; i++) {
        if (hasil[i] === kata) {
          sudahAda = true;
          break;
        }
      }
      if (!sudahAda) {
        hasil.push(kata);
      }
      return;
    }

    for (let i = index; i < arr.length; i++) {
      // swap
      let temp = arr[index];
      arr[index] = arr[i];
      arr[i] = temp;

      permute(arr, index + 1);

      // swap balik
      temp = arr[index];
      arr[index] = arr[i];
      arr[i] = temp;
    }
  }

  permute(chars, 0);
  return hasil;
}

// TEST CASE
console.log(cariKataKombinasi('abc'));
console.log(cariKataKombinasi('zzz'));
console.log(cariKataKombinasi('wow'));
console.log(cariKataKombinasi('cool'));
