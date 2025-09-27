import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { initDb } from "../../scripts/initDb";

export default function MapScreen() {
  const [conferencias, setConferencias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const db = await initDb();
      const rows = await db.getAllAsync("SELECT * FROM conferencias");
      setConferencias(rows);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const initialRegion = conferencias.length
    ? {
        latitude: conferencias[0].latitud,
        longitude: conferencias[0].longitud,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }
    : {
        latitude: -34.6037,
        longitude: -58.3816,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      };

  return (
    <MapView style={styles.map} initialRegion={initialRegion}>
      {conferencias.map((conf) => (
        <Marker
          key={conf.id}
          coordinate={{ latitude: conf.latitud, longitude: conf.longitud }}
          title={conf.titulo}
          description={`${conf.disertante} • ${conf.horaInicio}-${conf.horaFin}`}
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
