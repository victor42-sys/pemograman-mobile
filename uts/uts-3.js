const daftarMahasiswa = [
  { id: 1, nim: '2201001', nama: 'Budi Santoso',  prodi: 'Sistem Informasi',         angkatan: 2022, ipk: 3.45 },
  { id: 2, nim: '2201002', nama: 'Siti Aminah',   prodi: 'Teknik Informatika',       angkatan: 2022, ipk: 3.82 },
  { id: 3, nim: '2201003', nama: 'Agus Wijaya',   prodi: 'Informatika',              angkatan: 2021, ipk: 3.2  },
  { id: 4, nim: '2201004', nama: 'Dewi Lestari',  prodi: 'Rekayasa Perangkat Lunak', angkatan: 2022, ipk: 3.61 },
  { id: 5, nim: '2201005', nama: 'Rizky Pratama', prodi: 'Sistem Informasi',         angkatan: 2023, ipk: 2.95 },
];

const hasil = daftarMahasiswa.filter((m) => m.nim === '2201002');

console.log(`Nama: ${hasil[0].nama}`);
console.log(`Jumlah ditemukan: ${hasil.length}`);