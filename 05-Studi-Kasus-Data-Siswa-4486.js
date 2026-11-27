
const namaSiswa = [
  "Andi",
  "Budi",
  "Citra",
  "Dewi",
  "Eko"
];

const nilaiSiswa = [80, 75, 90, 85, 70];

console.log("Jumlah siswa:", namaSiswa.length);
console.log("Siswa pertama:", namaSiswa[0], "- Nilai:", nilaiSiswa[0]);
console.log(
  "Siswa terakhir:", namaSiswa[namaSiswa.length - 1],
  "- Nilai:", nilaiSiswa[nilaiSiswa.length - 1]
);

nilaiSiswa[1] = 88;
nilaiSiswa[4] = 82;

console.log("Siswa ketiga:", namaSiswa[2], "- Nilai:", nilaiSiswa[2]);
console.log("Nama siswa:", namaSiswa);
console.log("Nilai siswa:", nilaiSiswa);

const indeksDicari = 7;

if (indeksDicari >= 0 && indeksDicari < namaSiswa.length) {
  console.log("Indeks", indeksDicari, "tersedia:", namaSiswa[indeksDicari]);
} else {
  console.log("Indeks", indeksDicari, "tidak tersedia.");
}
