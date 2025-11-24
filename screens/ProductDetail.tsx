import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "ProductDetail">;

export default function ProductDetail({ route, navigation }: Props) {
  const { product } = route.params;
  const [quantity, setQuantity] = useState(1);

  return (
    <View style={styles.container}>
      <Image source={product.image} style={styles.image} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>{product.price}</Text>
      <Text style={styles.description}>
        Este es un excelente producto ideal para niños. Material resistente y de alta calidad.
      </Text>

      <View style={styles.counter}>
        <TouchableOpacity
          style={styles.counterBtn}
          onPress={() => quantity > 1 && setQuantity(quantity - 1)}
        >
          <Text style={styles.counterText}>-</Text>
        </TouchableOpacity>

        <Text style={styles.quantity}>{quantity}</Text>

        <TouchableOpacity
          style={styles.counterBtn}
          onPress={() => setQuantity(quantity + 1)}
        >
          <Text style={styles.counterText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.buyBtn}
        onPress={() => navigation.navigate("Payment")}
      >
        <Text style={styles.buyText}>Comprar</Text>
      </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Catalog")}>
       <Text style={styles.backButton}>←</Text>
        </TouchableOpacity> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "white" },
  image: { width: "70%", height: 250, borderRadius: 10, marginBottom: 20 },
  backButton: { fontSize: 24, alignSelf: 'flex-start', marginLeft: 20, paddingTop: 40},
  title: { fontSize: 24, fontWeight: "bold" },
  price: { fontSize: 20, color: "#2563eb", marginBottom: 10 },
  description: { fontSize: 16, color: "#555", marginBottom: 20 },
  counter: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  counterBtn: { backgroundColor: "#ddd", padding: 10, borderRadius: 8 },
  counterText: { fontSize: 20, fontWeight: "bold" },
  quantity: { marginHorizontal: 20, fontSize: 20, fontWeight: "bold" },
  buyBtn: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buyText: { color: "white", fontSize: 18, fontWeight: "bold" },



});
