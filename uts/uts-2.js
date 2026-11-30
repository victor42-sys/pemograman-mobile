const mahasiswa = {nama: 'siti aminah', alamat: null};

console.log(`kota: ${mahasiswa.alamat ? mahasiswa.alamat.kota : 'kota tidak tercatat'}`);
console.log(`alamat: ${mahasiswa.alamat ?? 'alamat tidak tercatat'}`);