import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function SuccessScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backButton}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Pago Exitoso</Text>

      <Image 
        source={require("../assets/pago1.png")} 
        style={styles.checkImage}
      />

      <TouchableOpacity 
        style={styles.menuButton}
        onPress={() => navigation.navigate("Catalog")}
      >
        <Text style={styles.menuButtonText}>Volver al menú</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 40, backgroundColor: "#fff" },
  backButton: { fontSize: 24, alignSelf: 'flex-start', marginLeft: 20 },
  title: { fontSize: 24, marginTop: 20, marginBottom: 20 },
  checkImage: { width: 220, height: 220, marginVertical: 30 },
  menuButton: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 25,
    width: '60%',
    alignItems: 'center'
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  }
});