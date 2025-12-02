import { Link } from "expo-router";
import { useEffect, useState } from "react";
import api from "./services/api";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Room {
  id: number;
  name: string;
  deviceId: string;
  active: boolean;
}

export default function Home() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [alerts, setAlerts] = useState<Record<number, { metric: string; type: string }[]>>({});

  useEffect(() => {
    api.get<Room[]>("/rooms").then(res => setRooms(res.data));
    api.get<{ roomId: number; metric: string; type: string }[]>("/alerts/open").then(res => {
      const map: Record<number, { metric: string; type: string }[]> = {};
      res.data.forEach(e => {
        if (!map[e.roomId]) map[e.roomId] = [];
        map[e.roomId].push({ metric: e.metric, type: e.type });
      });
      setAlerts(map);
    });
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Salas Monitoradas</Text>

      {rooms.map((r) => (
        <Link key={r.id} href={`/rooms/${r.id}`} asChild>
          <TouchableOpacity style={{ padding: 15, backgroundColor: alerts[r.id]?.length ? "#fee" : "#eee", marginBottom: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <View>
              <Text>{r.name}</Text>
              {alerts[r.id]?.length ? (
                <Text style={{ color: "red", fontSize: 12 }}>
                  {alerts[r.id].map(a => `${a.metric}-${a.type}`).join(", ")}
                </Text>
              ) : null}
            </View>
            {alerts[r.id]?.length ? <Ionicons name="warning" size={18} color="red" /> : null}
          </TouchableOpacity>
        </Link>
      ))}
    </View>
  );
}
