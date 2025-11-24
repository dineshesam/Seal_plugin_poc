import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

const Card = ({ imageUri, brand, name, price }) => (
  <View style={styles.card}>
    <Image source={{ uri: imageUri }} style={styles.image} />
    <Text style={styles.brand}>{brand}</Text>
    <Text style={styles.name}>{name}</Text>
    <Text style={styles.price}>{price}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 8,
  },
  brand: {
    fontWeight: 'bold',
  },
  name: {
    color: '#555',
  },
  price: {
    color: '#28a745',
    fontWeight: 'bold',
  },
});

export default Card;
