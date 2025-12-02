import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import api from ".././services/api";
import { View, Text } from "react-native";

interface Reading {
  temperature: number;
  humidity: number;
  timestamp: string;
}

export default function HistoryScreen() {
  const { id } = useLocalSearchParams();
  const [history, setHistory] = useState<Reading[]>([]);

  useEffect(() => {
    api.get<Reading[]>(`/history/${id}`).then(res => setHistory(res.data));
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Histórico da Sala {id}</Text>

      {history.map((h, i) => (
        <Text key={i}>
          {h.timestamp} → {h.temperature} °C / {h.humidity} %
        </Text>
      ))}
    </View>
  );
}
