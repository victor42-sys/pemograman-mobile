import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.nama}>Hello sister</Text>

      <Text style={styles.judul}>
        Hitung Luas Persegi Panjang
      </Text>

      <Text>Panjang</Text>
      <Text style={styles.input}>Input Panjang</Text>

      <Text>Lebar</Text>
      <Text style={styles.input}>Input Lebar</Text>

      <Button title="Hitung" />

      <Text>Luas Persegi Panjang = 10 m2</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 30,
  },

  nama: {
    fontSize: 18,
    marginBottom: 20,
  },

  judul: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    marginBottom: 11,
  },
});