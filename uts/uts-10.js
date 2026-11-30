import { StyleSheet, Text } from 'react-native';

function LabelStatus({ aktif }) {
  return (
    <Text style={[styles.teks, aktif && style.aktif]}>
      {aktif ? 'Aktif' : 'Tidak aktif'}
    </Text>
  );
}
export default function App() {
  return(
    <View>
      <labelStatus aktif={false} />
      <labelStatus aktif={true} />
    </View>
  )
}


const styles = StyleSheet.create({
  teks: { fontSize: 16, color: '#111827' },
  aktif: { color: '#1d4ed8', fontWeight: 'bold' },
});