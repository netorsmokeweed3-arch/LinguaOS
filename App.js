import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { aiTechWords } from './data/aiTech';
import { devTeamPhrases } from './data/devTeam';
import { businessClientsPhrases } from './data/businessClients';
import Card from './Card';

const STORAGE_KEY = '@linguaos_word_stats_v1';

export default function App() {
  const [wordStats, setWordStats] = useState({});
  const [currentItems, setCurrentItems] = useState({ ai: null, dev: null, business: null });
  const [inputs, setInputs] = useState({ ai: '', dev: '', business: '' });
  const [statuses, setStatuses] = useState({ ai: null, dev: null, business: null });
  const [showHint, setShowHint] = useState({ ai: false, dev: false, business: false });

  // Завантаження статистики повторень при запуску
  useEffect(() => {
    loadStatsAndPickwords();
  }, []);

  const loadStatsAndPickwords = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const stats = stored ? JSON.parse(stored) : {};
      setWordStats(stats);
      pickSmartItems(stats);
    } catch (e) {
      console.error('Failed to load stats', e);
      pickSmartItems({});
    }
  };

  // Вибір слова, яке повторювалося найменше разів
  const getSmartItem = (arr, stats) => {
    if (!arr || arr.length === 0) return null;
    const sorted = [...arr].sort((a, b) => {
      const countA = stats[a.translation] || 0;
      const countB = stats[b.translation] || 0;
      return countA - countB;
    });
    const poolSize = Math.min(3, sorted.length);
    const randomIndex = Math.floor(Math.random() * poolSize);
    return sorted[randomIndex];
  };

  const pickSmartItems = (stats) => {
    setCurrentItems({
      ai: getSmartItem(aiTechWords, stats),
      dev: getSmartItem(devTeamPhrases, stats),
      business: getSmartItem(businessClientsPhrases, stats),
    });
    setInputs({ ai: '', dev: '', business: '' });
    setStatuses({ ai: null, dev: null, business: null });
    setShowHint({ ai: false, dev: false, business: false });
  };

  const checkAnswer = (cat) => {
    const targetItem = currentItems[cat];
    if (!targetItem) return;
    const isCorrect = inputs[cat].trim().toLowerCase() === targetItem.translation.trim().toLowerCase();
    setStatuses({ ...statuses, [cat]: isCorrect ? 'correct' : 'wrong' });
  };

  const nextRound = async () => {
    try {
      const updatedStats = { ...wordStats };
      ['ai', 'dev', 'business'].forEach((cat) => {
        if (currentItems[cat]) {
          const key = currentItems[cat].translation;
          updatedStats[key] = (updatedStats[key] || 0) + 1;
        }
      });

      setWordStats(updatedStats);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStats));
    } catch (e) {
      console.error('Failed to save stats', e);
    }

    pickSmartItems(wordStats);
    BackHandler.exitApp();
  };

  return (
    <View style={s.container}>
      <Text style={s.header}>LinguaOS 🧠</Text>

      {currentItems.ai && (
        <Card
          title="🤖 AI & ДОКУМЕНТАЦІЯ"
          category="ai"
          item={currentItems.ai}
          input={inputs.ai}
          status={statuses.ai}
          showHint={showHint.ai}
          onInputChange={(t) => setInputs({ ...inputs, ai: t })}
          onCheck={() => checkAnswer('ai')}
          onToggleHint={() => setShowHint({ ...showHint, ai: !showHint.ai })}
        />
      )}

      {currentItems.dev && (
        <Card
          title="💻 КОМАНДНА РОЗРОБКА"
          category="dev"
          item={currentItems.dev}
          input={inputs.dev}
          status={statuses.dev}
          showHint={showHint.dev}
          onInputChange={(t) => setInputs({ ...inputs, dev: t })}
          onCheck={() => checkAnswer('dev')}
          onToggleHint={() => setShowHint({ ...showHint, dev: !showHint.dev })}
        />
      )}

      {currentItems.business && (
        <Card
          title="💼 БІЗНЕС ТА КЛІЄНТИ"
          category="business"
          item={currentItems.business}
          input={inputs.business}
          status={statuses.business}
          showHint={showHint.business}
          onInputChange={(t) => setInputs({ ...inputs, business: t })}
          onCheck={() => checkAnswer('business')}
          onToggleHint={() => setShowHint({ ...showHint, business: !showHint.business })}
        />
      )}

      <TouchableOpacity style={s.btnNext} onPress={nextRound}>
        <Text style={s.btnNextText}>Наступні слова ➔</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', paddingTop: 50, paddingHorizontal: 16 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 20 },
  btnNext: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 4, marginBottom: 30 },
  btnNextText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});