// screens/CatalogScreen.tsx
import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, NavigationProp } from "@react-navigation/native";

// TRAER los tipos que necesitamos
import { TabParamList } from "../navigation/TabsNavigator";
import { Product } from "../navigation/AppNavigator";

type CatalogNav = NavigationProp<TabParamList, "Catalog">;

const productsData: Product[] = [
  { id: "1", name: "Lego de Zorrito", price: "$150.00", image: require("../assets/lego.avif") },
  { id: "2", name: "Muñeca de Barbi", price: "$200.00", image: require("../assets/muñeca.jpg") },
  { id: "3", name: "Pistola", price: "$450.00", image: require("../assets/pistola.jpg") },
  { id: "4", name: "Funko", price: "$80.00", image: require("../assets/funko.png") },
  { id: "5", name: "Rompezabezas", price: "$250.00", image: require("../assets/rompecab.jpg") },
  { id: "6", name: "Uno.Juego de Mesa", price: "$50.00", image: require("../assets/uno.jpg") },
  { id: "7", name: "Cocinita", price: "$1,200.00", image: require("../assets/cocina1.jpg") },
  { id: "8", name: "Terreneitor", price: "$400.00", image: require("../assets/terreneitor.jpg") }
];

export default function CatalogScreen() {
  // useNavigation DENTRO del componente y con el tipo correcto
  const navigation = useNavigation<CatalogNav>();
  const [search, setSearch] = useState("");

  const filteredProducts = productsData.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar..."
          value={search}
          onChangeText={setSearch}
        />
        <Ionicons name="search" size={22} color="gray" style={{ marginLeft: 10 }} />
      </View>

      <Text style={styles.title}>Catálogo</Text>

      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => {
                navigation.navigate("ProductDetail", { product: item });
              }}
            >
              <Text style={styles.btnText}>Comprar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "white" },
  searchContainer: { flexDirection: "row", backgroundColor: "#f0f0f0", padding: 10, borderRadius: 20, alignItems: "center", marginBottom: 15 },
  searchInput: { flex: 1 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 15 },
  card: { width: "48%", backgroundColor: "#cbc8c8ff", padding: 10, borderRadius: 12, alignItems: "center", marginBottom: 20, elevation: 3 },
  image: { width: 120, height: 120, borderRadius: 10, marginBottom: 10 },
  name: { fontSize: 14, fontWeight: "bold", textAlign: "center", marginBottom: 5 },
  price: { fontSize: 14, color: "#2563eb", marginBottom: 8 },
  btn: { backgroundColor: "#2563eb", paddingVertical: 6, paddingHorizontal: 20, borderRadius: 8 },
  btnText: { color: "white", fontWeight: "bold" },
});
