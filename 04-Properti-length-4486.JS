const daftarProduk = [
  "Keyboard",
  "Mouse",
  "Monitor",
  "Flashdisk",
  "Headset",
  "Webcam"
];

const indeksTerakhir = daftarProduk.length - 1;
const indeksTengah = Math.floor((daftarProduk.length - 1) / 2);

console.log("Jumlah produk:", daftarProduk.length);
console.log("Indeks produk terakhir:", indeksTerakhir);
console.log("Produk terakhir:", daftarProduk[indeksTerakhir]);
console.log("Produk tengah sebelah kiri:", daftarProduk[indeksTengah]);
