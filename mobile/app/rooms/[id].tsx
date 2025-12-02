import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import api from ".././services/api";
import { View, Text } from "react-native";

interface Reading {
  temperature: number;
  humidity: number;
  timestamp: string;
}

export default function Room() {
  const { id } = useLocalSearchParams();
  const [data, setData] = useState<Reading | null>(null);

  useEffect(() => {
    api.get<Reading[]>(`/history/${id}`).then(res => {
      if (res.data.length > 0) {
        setData(res.data[res.data.length - 1]);
      }
    });
  }, []);

  if (!data) return <Text>Carregando...</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Sala {id}</Text>
      <Text>Temperatura: {data.temperature} °C</Text>
      <Text>Umidade: {data.humidity} %</Text>
      <Text>Última leitura: {data.timestamp}</Text>
    </View>
  );
}
