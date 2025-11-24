import React from 'react';
import { StyleSheet, View, Image, Text, ImageBackground } from 'react-native';

const Card = ({imageuri}) => {
  return (
    <View style={styles.card}>
      <ImageBackground
        style={styles.image}
        imageStyle={styles.image_image}
        source={{ uri: imageuri }}
        resizeMode="cover"></ImageBackground>
      <View style={styles.info}>
        <View style={styles.brand}>
          <Text
            style={styles.text}
            numberOfLines={2}>
            Brand
          </Text>
        </View>
        <View style={styles.brand}>
          <Text
            style={styles.text_1}
            numberOfLines={2}>
            Product name
          </Text>
        </View>
        <View style={styles.brand}>
          <Text
            style={styles.text_2}
            numberOfLines={2}>
            $10.99
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { width: 148, height: 223, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 12, overflow: 'hidden', position: 'relative' },
  image: { width: 148, height: 148, flexShrink: 0 },
  image_image: { borderRadius: 8 },
  info: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, flexShrink: 0, alignSelf: 'stretch', position: 'relative' },
  brand: { flexShrink: 0, alignSelf: 'stretch', display: 'flex', position: 'relative', flexDirection: 'row' },
  text: { fontSize: 12, fontFamily: 'Inter', fontWeight: '400', lineHeight: '140%', color: 'rgba(0, 0, 0, 0.5)', overflow: 'hidden', display: '-webkit-box', WebkitBoxOrient: 'vertical' },
  text_1: { fontSize: 14, fontFamily: 'Inter', fontWeight: '400', lineHeight: '140%', color: '#000000', overflow: 'hidden', display: '-webkit-box', WebkitBoxOrient: 'vertical' },
  text_2: { fontSize: 16, fontFamily: 'Inter', fontWeight: '500', lineHeight: '140%', color: '#000000', overflow: 'hidden', display: '-webkit-box', WebkitBoxOrient: 'vertical' },
});

export default Card;
