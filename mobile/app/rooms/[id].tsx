import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import api from ".././services/api";
import { View, Text } from "react-native";
import { useNavigation } from "expo-router";

interface Reading {
  temperature: number;
  humidity: number;
  timestamp: string;
}

interface Room {
  id: number;
  name: string;
  deviceId: string;
  active: boolean;
}

export default function Room() {
  const { id } = useLocalSearchParams();
  const [data, setData] = useState<Reading | null>(null);
  const [status, setStatus] = useState<{ metric: string; type: string }[]>([]);
  const [room, setRoom] = useState<Room | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    api.get<Reading[]>(`/history/${id}`).then(res => {
      if (res.data.length > 0) {
        setData(res.data[res.data.length - 1]);
      }
    });
    api.get<{ roomId: number; status: { metric: string; type: string }[] }>(`/alerts/${id}/status`).then(res => {
      setStatus(res.data.status || []);
    });
    api.get<Room[]>(`/rooms`).then(res => {
      const r = res.data.find(x => String(x.id) === String(id));
      if (r) setRoom(r);
    });
  }, []);

  useEffect(() => {
    if (room) navigation.setOptions({ title: room.name });
  }, [room]);

  if (!data) return <Text>Carregando...</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Text>Temperatura: {data.temperature} °C</Text>
      <Text>Umidade: {data.humidity} %</Text>
      <Text>Última leitura: {data.timestamp}</Text>
      {status.length > 0 && (
        <Text>
          Alerta: {status.map(s => `${s.metric}-${s.type}`).join(", ")}
        </Text>
      )}
    </View>
  );
}
