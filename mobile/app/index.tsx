import { Link } from "expo-router";
import { useEffect, useState } from "react";
import api from "./services/api";
import { View, Text, TouchableOpacity } from "react-native";

interface Room {
  id: number;
  name: string;
  deviceId: string;
  active: boolean;
}

export default function Home() {
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    api.get<Room[]>("/rooms").then(res => setRooms(res.data));
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Salas Monitoradas</Text>

      {rooms.map((r) => (
        <Link key={r.id} href={`/rooms/${r.id}`} asChild>
          <TouchableOpacity style={{ padding: 15, backgroundColor: "#eee", marginBottom: 10 }}>
            <Text>{r.name}</Text>
          </TouchableOpacity>
        </Link>
      ))}
    </View>
  );
}
