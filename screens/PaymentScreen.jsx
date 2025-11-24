import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function PaymentScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backButton}>←</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Nombre en tarjeta</Text>
      <TextInput style={styles.input} />

      <Text style={styles.label}>Número de tarjeta (sin espacios)</Text>
      <TextInput style={styles.input} keyboardType="numeric" />

      <Text style={styles.label}>Fecha de expiración</Text>

      <View style={styles.row}>
        <TextInput style={styles.miniInput} placeholder="MES" keyboardType="numeric" />
        <TextInput style={styles.miniInput} placeholder="AÑO" keyboardType="numeric" />
        <TextInput style={styles.cvvInput} placeholder="CVV" keyboardType="numeric" />
      </View>

      <TouchableOpacity 
        style={styles.payButton}
        onPress={() => navigation.navigate("Success")}
      >
        <Text style={styles.payButtonText}>Finalizar Pago</Text>
      </TouchableOpacity>
        
        <Image source={require('../assets/pagos.jpg')}
        style={styles.cardImage}
        resizeMode='contain'
        />
     </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: '#fff' },
  backButton: { fontSize: 24, marginBottom: 10 },
  label: { fontSize: 16, marginTop: 10 },
  input: {
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 8,
    marginTop: 5
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10
  },
  miniInput: {
    flex: 1,
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 8
  },
  cvvInput: {
    width: 80,
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 8
  },
  payButton: {
    marginTop: 30,
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center'
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },

  cardImage:{
    marginTop:60,
    alignSelf:'center',
  },

});