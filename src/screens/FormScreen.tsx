import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';

const API_URL = 'http://10.0.2.2:3000/transactions';

export default function FormScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('');
  const [note, setNote] = useState('');

  const simpanData = async () => {
    if (!title.trim()) {
      Alert.alert("Validasi", "Judul wajib diisi");
      return;
    }
    if (!amount.trim()) {
      Alert.alert("Validasi", "Nominal wajib diisi");
      return;
    }
    if (!type) {
      Alert.alert("Validasi", "Silakan pilih tipe");
      return;
    }

    const cleanAmount = amount.replace(/\./g, '');
    try {
      await axios.post(API_URL, {
        title,
        amount: parseInt(cleanAmount),
        type,
        date: new Date().toISOString().slice(0, 10),
        note,
      });
      Alert.alert('Sukses', 'Data berhasil disimpan');
      navigation.goBack();
    } catch (error: any) {
      console.log('ERROR:', error.response || error.message);
      Alert.alert('Error', 'Gagal simpan data');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Judul</Text>
      <TextInput
        placeholder="Masukkan judul"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <Text style={styles.label}>Nominal</Text>
      <TextInput
        placeholder="Masukkan nominal"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      <Text style={styles.label}>Tipe</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={type} onValueChange={setType}>
          <Picker.Item label="Pilih Tipe" value="" />
          <Picker.Item label="Pemasukan" value="income" />
          <Picker.Item label="Pengeluaran" value="expense" />
        </Picker>
      </View>

      <Text style={styles.label}>Catatan</Text>
      <TextInput
        placeholder="Masukkan catatan (opsional)"
        value={note}
        onChangeText={setNote}
        style={[styles.input, { height: 80 }]}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={simpanData}>
        <Text style={styles.buttonText}>Simpan</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 15,
    backgroundColor: '#fff',
    textAlignVertical: 'top',
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
