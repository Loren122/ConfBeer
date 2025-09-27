import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { initDb } from "../../scripts/initDb";

export default function ConferenceList() {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const router = useRouter();

  const pageSize = 10;

  useEffect(() => {
    const fetchData = async () => {
      const db = await initDb();
      const totalCount = await db.getFirstAsync<{ total: number }>(
        "SELECT COUNT(*) as total FROM conferencias"
      );
      setTotal(totalCount?.total || 0);

      const offset = (page - 1) * pageSize;
      const rows = await db.getAllAsync(
        `SELECT * FROM conferencias LIMIT ${pageSize} OFFSET ${offset}`
      );
      setData(rows);
    };
    fetchData();
  }, [page]);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ pathname: "/conferenceDetail", params: { id: item.id } })}
          >
            <Image source={{ uri: item.imagen }} style={styles.image} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.title}>{item.titulo}</Text>
              <Text>{item.disertante}</Text>
              <Text>
                {item.horaInicio} - {item.horaFin}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
      <View style={styles.pagination}>
        <Button title="Anterior" onPress={() => setPage((p) => Math.max(1, p - 1))} />
        <Text>Página {page}</Text>
        <Button
          title="Siguiente"
          onPress={() => setPage((p) => (p * pageSize < total ? p + 1 : p))}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginVertical: 8,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 8,
  },
  image: { width: 80, height: 80, borderRadius: 8 },
  title: { fontWeight: "bold", fontSize: 16 },
  pagination: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
});
