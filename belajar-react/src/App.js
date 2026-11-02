import KartuMahasiswa from "./components/KartuMahasiswa";

import { useState } from "react";

const mahasiswa = [
  {
    nama: "Budi Santoso",
    nim: "231002",
    programStudi: "Informatika"
  },
  {
    nama: "Siti Aminah",
    nim: "231003",
    programStudi: "Sistem Informasi"
  },
  {
    nama: "Rina Putri",
    nim: "231004",
    programStudi: "Informatika"
  }
];

function Counter(){
  // const count = 0;
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter</h1>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
      <button onClick={() => setCount(count - 1)}>Kurang</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

function App() {
  return (
    <div>
      <Counter />
      {mahasiswa.map((mhs) => (
        <KartuMahasiswa
          nama={mhs.nama}
          nim={mhs.nim}
          program_studi={mhs.programStudi}
        />
      ))}
    </div>
  );
}

export default App;