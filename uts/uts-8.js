import { Image, StyleSheet } from 'react-native';

export default function LogoKampus() {
  return (
    <Image
      source={{ uri: 'https://ibbi.ac.id/wp-content/uploads/2022/10/cropped-ibbi_logo-300x300.png' }}
      style={styles.logo}
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
});