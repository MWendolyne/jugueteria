import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function LoginScreen({ navigation }: { navigation: any }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email === "zuzu@gmail.com" && password === "1234") {
      navigation.navigate("Catalog");
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerText}>Juguetería 🛕</Text>
         <Text style={styles.headerText}>Risas y Juegos</Text>
      </View>

      
      <Image 
        source={require("../assets/z1.png")}  
        style={styles.userImage}
      />

      <TextInput
        style={styles.input}
        placeholder="Correo"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

    
      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>Ingresar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20,
    alignItems: "center",
    backgroundColor: "#ffffff"
  },

  header: {
    width: "100%",
    backgroundColor: "#1e40af",
    paddingVertical: 20,
    marginBottom: 30,
    borderRadius: 10
  },

  headerText: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center"
  },

  userImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 25
  },

  input: {
    width: "85%",
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16
  },

  btn: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    width: "60%",
    borderRadius: 10,
    marginTop: 10
  },

  btnText: { 
    color: "#fff", 
    textAlign: "center", 
    fontSize: 18,
    fontWeight: "500"
  }
});
