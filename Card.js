import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function Card({ title, category, item, input, status, showHint, onInputChange, onCheck, onToggleHint }) {
  return (
    <View style={s.card}>
      <Text style={s.catTitle}>{title}</Text>
      <Text style={s.term}>{item.term}</Text>
      <TextInput
        style={[s.input, status === 'correct' && s.correct, status === 'wrong' && s.wrong]}
        placeholder="Введіть переклад..."
        placeholderTextColor="#888"
        value={input}
        onChangeText={onInputChange}
      />
      {showHint && <Text style={s.hint}>Підказка: {item.translation}</Text>}
      <View style={s.row}>
        <TouchableOpacity style={s.btnCheck} onPress={onCheck}>
          <Text style={s.btnText}>Перевірити</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btnHint} onPress={onToggleHint}>
          <Text style={s.btnText}>Підказка</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: '#1e1e1e', borderRadius: 12, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#333' },
  catTitle: { fontSize: 12, color: '#aaa', marginBottom: 4, textTransform: 'uppercase' },
  term: { fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 10 },
  input: { backgroundColor: '#2a2a2a', color: '#fff', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8, fontSize: 14, marginBottom: 8 },
  correct: { borderColor: '#2e7d32', backgroundColor: '#1b381e' },
  wrong: { borderColor: '#c62828', backgroundColor: '#381b1b' },
  hint: { color: '#ffa726', fontSize: 13, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  btnCheck: { backgroundColor: '#0d47a1', flex: 1, padding: 8, borderRadius: 6, alignItems: 'center', marginRight: 6 },
  btnHint: { backgroundColor: '#424242', padding: 8, borderRadius: 6, alignItems: 'center', paddingHorizontal: 16 },
  btnText: { color: '#fff', fontSize: 13, fontWeight: '600' }
});