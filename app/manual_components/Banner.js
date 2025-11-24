import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

const Banner = ({ imageUri, title }) => (
  <View style={styles.card}>
    <Image source={{ uri: imageUri }} style={styles.image} />
    <Text style={styles.title}>{title}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
  },
  title: {
    position: 'absolute',
    top: 10,
    left: 10,
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Banner;
