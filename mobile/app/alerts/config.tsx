import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import api from ".././services/api";
import { View, Text, TextInput, Button } from "react-native";

export default function ConfigAlert() {
  const { id } = useLocalSearchParams();
  const [config, setConfig] = useState({
    tMin: "",
    tMax: "",
    uMin: "",
    uMax: ""
  });

  useEffect(() => {
    api.get(`/alerts/${id}`).then(res => {
      if (res.data) setConfig(res.data);
    });
  }, []);

  function save() {
    const tMin = Number(config.tMin);
    const tMax = Number(config.tMax);
    const uMin = Number(config.uMin);
    const uMax = Number(config.uMax);
    api.post("/alerts", { roomId: Number(id), tMin, tMax, uMin, uMax });
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Configurar Alertas</Text>

      <TextInput
        placeholder="Temperatura mínima"
        value={String(config.tMin)}
        onChangeText={v => setConfig({ ...config, tMin: v })}
      />
      <TextInput
        placeholder="Temperatura máxima"
        value={String(config.tMax)}
        onChangeText={v => setConfig({ ...config, tMax: v })}
      />

      <TextInput
        placeholder="Umidade mínima"
        value={String(config.uMin)}
        onChangeText={v => setConfig({ ...config, uMin: v })}
      />
      <TextInput
        placeholder="Umidade máxima"
        value={String(config.uMax)}
        onChangeText={v => setConfig({ ...config, uMax: v })}
      />

      <Button title="Salvar" onPress={save} />
    </View>
  );
}
