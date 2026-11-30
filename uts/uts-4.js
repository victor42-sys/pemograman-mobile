const daftarNilai = (3.45, 3.82, 3.61, 2.95);
let total = 0;

for (const indeks in daftarNilai) {
    total = total + daftarNilai[indeks];
}
console.log('total ipk: ${total.toFixed(2)}');