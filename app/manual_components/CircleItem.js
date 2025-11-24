// components/CircleItem.js
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const CircleItem = ({ imageUri, label }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: 38,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
});

export default CircleItem;
