import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Button,
} from 'react-native';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';

const API_URL = 'http://10.0.2.2:3000/transactions';

const formatTanggal = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function HomeScreen({ navigation }) {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [filterType, setFilterType] = useState<string>('');

  const loadData = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
      setFilteredData(res.data);
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadData);
    return unsubscribe;
  }, [navigation]);

  const applyFilter = () => {
    let temp = [...data];
    if (filterType) temp = temp.filter(item => item.type === filterType);
    setFilteredData(temp);
  };

  const resetFilter = () => {
    setFilterType('');
    setFilteredData(data);
  };

  const total = filteredData.reduce((sum, item) => {
    const nominal = parseInt(item.amount) || 0;
    return item.type === 'income' ? sum + nominal : sum - nominal;
  }, 0);

  const hapusData = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      Alert.alert('Sukses', 'Data berhasil dihapus');
      loadData();
    } catch {
      Alert.alert('Error', 'Gagal hapus data');
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.amount}>
        Rp {parseInt(item.amount).toLocaleString('id-ID')}
      </Text>
      <Text style={styles.type}>
        {item.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
      </Text>
      <Text style={styles.date}>Tanggal: {formatTanggal(item.date)}</Text>
      {item.note && <Text style={styles.note}>Catatan: {item.note}</Text>}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => navigation.navigate('Edit', { item })}
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() =>
            Alert.alert('Konfirmasi', 'Hapus data ini?', [
              { text: 'Batal' },
              {
                text: 'Hapus',
                onPress: () => hapusData(item.id),
                style: 'destructive',
              },
            ])
          }
        >
          <Text style={styles.buttonText}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Button
        title="➕ Tambah Data"
        onPress={() => navigation.navigate('Form')}
      />

      <FlatList
        data={filteredData}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 30 }}
        ListHeaderComponent={
          <>
            {/* FILTER */}
            <View style={styles.filterCard}>
              <Text style={styles.filterLabel}>Filter Tipe:</Text>
              <Picker selectedValue={filterType} onValueChange={setFilterType}>
                <Picker.Item label="Semua" value="" />
                <Picker.Item label="Pemasukan" value="income" />
                <Picker.Item label="Pengeluaran" value="expense" />
              </Picker>

              <View style={styles.filterButtons}>
                <Button title="Terapkan Filter" onPress={applyFilter} />
                <Button
                  title="Reset Filter"
                  onPress={resetFilter}
                  color="#de3428"
                />
              </View>
            </View>

            {/* SALDO */}
            <View style={styles.saldoCard}>
              <Text style={styles.saldoLabel}>Saldo Saat Ini</Text>
              <Text style={styles.saldoAmount}>
                Rp {total.toLocaleString('id-ID')}
              </Text>
            </View>
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f2f2f2' },
  filterCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginVertical: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    // overflow: 'visible', // pastikan ini visible
  },
  filterLabel: { fontWeight: '600', marginBottom: 5 },
  filterPicker: { height: 40, width: '100%' },
  filterButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  saldoCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  saldoLabel: { fontSize: 14, color: '#555', marginBottom: 5 },
  saldoAmount: { fontSize: 20, fontWeight: '700' },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: '600' },
  amount: { fontSize: 16, marginTop: 5, fontWeight: '500' },
  type: { fontSize: 14, marginTop: 2, color: '#666' },
  date: { fontSize: 13, marginTop: 2, color: '#555' },
  note: { fontSize: 13, marginTop: 2, color: '#777', fontStyle: 'italic' },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginLeft: 10,
  },
  editButton: { backgroundColor: '#4CAF50' },
  deleteButton: { backgroundColor: '#F44336' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
