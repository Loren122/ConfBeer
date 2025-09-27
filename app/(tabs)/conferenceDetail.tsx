import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ActivityIndicator, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import MapView, { Marker } from "react-native-maps";
import { initDb } from "../../scripts/initDb";

export default function ConferenceDetail() {
  const { id } = useLocalSearchParams();
  const [conf, setConf] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // normalizar id a number
  const confId = Array.isArray(id) ? parseInt(id[0], 10) : parseInt(id ?? "0", 10);

  useEffect(() => {
    const fetchConf = async () => {
      const db = await initDb();
      const result = await db.getFirstAsync(
        "SELECT * FROM conferencias WHERE id = ?",
        [confId]
      );
      setConf(result);
      setLoading(false);
    };
    fetchConf();
  }, [confId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!conf) {
    return (
      <View style={styles.center}>
        <Text>No se encontró la conferencia</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: conf.imagen }} style={styles.image} />
      <Text style={styles.title}>{conf.titulo}</Text>
      <Text style={styles.speaker}>Disertante: {conf.disertante}</Text>
      <Text style={styles.time}>
        {conf.horaInicio} - {conf.horaFin}
      </Text>
      <Text style={styles.description}>{conf.descripcion}</Text>

      <Text style={styles.mapLabel}>Ubicación:</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: conf.latitud,
          longitude: conf.longitud,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{ latitude: conf.latitud, longitude: conf.longitud }}
          title={conf.titulo}
          description={conf.disertante}
        />
      </MapView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  speaker: {
    fontSize: 18,
    marginBottom: 4,
  },
  time: {
    fontSize: 16,
    color: "#666",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    marginBottom: 20,
  },
  mapLabel: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  map: {
    width: "100%",
    height: 250,
    borderRadius: 8,
  },
});
