import { 
  View, Text, StyleSheet, 
  Button, Pressable, Image } from 'react-native';

function KartuMahasiswa({ nama, jurusan, universitas, gambar ="apel.jpg"}) {
return (
    <View style={styles.card}>
      <Image source={require(`./assets/apel.jpg`)} 
        style={styles.gambar}
      />
      <Text style={styles.nama}>{nama}</Text>
      <Text style={styles.informasi}>Jurusan : {jurusan} </Text>
      <Text style={styles.informasi}>Universitas : {universitas}</Text>
    </View>
)
}

export default function App(){
  function handlePress(){
    return console.log("Tombol ditekan");
  }

  // https://short.ezapp.id/6KlW
  return (
    <View style={styles.container}>
      <KartuMahasiswa 
        nama="Rizky Maulana" 
        jurusan="Teknik Informatika"
        universitas="Universitas Indonesia"
      />
      <KartuMahasiswa
        nama="Aldi Taher"
        jurusan="Sistem Informasi"
        universitas="IBBI"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  gambar: {
    width: 80,
    height: 80,
    borderRadius: 100
  },
  nama: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  informasi: {
    fontSize: 16,
    color: 'gray'
  },
});