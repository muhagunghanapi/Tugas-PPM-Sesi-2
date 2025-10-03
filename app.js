import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [sisi, setSisi] = useState('');
  const [luas, setLuas] = useState(null);

  const hitungLuas = () => {
    const s = parseFloat(sisi);
    if (!isNaN(s)) setLuas(s * s);
  };

  return (
    <View style={styles.container}>
      <Text>Hitung Luas Persegi</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan sisi"
        keyboardType="numeric"
        value={sisi}
        onChangeText={setSisi}
      />
      <Button title="Hitung" onPress={hitungLuas} />
      {luas !== null && <Text>Luas = {luas}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  input: { borderWidth: 1, width: '80%', padding: 8, marginVertical: 12 }
});
