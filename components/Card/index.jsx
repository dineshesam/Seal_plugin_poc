import React from 'react';
import { StyleSheet, View, Image, Text, ImageBackground } from 'react-native';

const Card = (props) => {
  const { style } = props;

  return (
    <View style={[style, styles.card_1]}>
      <ImageBackground
        style={styles.image_1}
        imageStyle={styles.image_1_image}></ImageBackground>
      <View style={styles.info}>
        <View style={styles.brand}>
          <Text
            style={styles.text_2}
            numberOfLines={2}>
            Brand
          </Text>
        </View>
        <View style={styles.brand}>
          <Text
            style={styles.text_3}
            numberOfLines={2}>
            Product name
          </Text>
        </View>
        <View style={styles.brand}>
          <Text
            style={styles.text_4}
            numberOfLines={2}>
            $10.99
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card_1: { width: 148, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 12, flexShrink: 0, overflow: 'hidden' },
  image_1: { width: 148, height: 148, flexShrink: 0 },
  image_1_image: { borderRadius: 8 },
  info: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, flexShrink: 0, alignSelf: 'stretch' },
  brand: { flexShrink: 0, alignSelf: 'stretch', display: 'flex', flexDirection: 'row' },
  text_2: { fontSize: 12, fontFamily: 'Inter', fontWeight: '400', lineHeight: '140%', color: 'rgba(0, 0, 0, 0.5)', overflow: 'hidden', display: '-webkit-box', WebkitBoxOrient: 'vertical' },
  text_3: { fontSize: 14, fontFamily: 'Inter', fontWeight: '400', lineHeight: '140%', color: '#000000', overflow: 'hidden', display: '-webkit-box', WebkitBoxOrient: 'vertical' },
  text_4: { fontSize: 16, fontFamily: 'Inter', fontWeight: '500', lineHeight: '140%', color: '#000000', overflow: 'hidden', display: '-webkit-box', WebkitBoxOrient: 'vertical' },
});

export default Card;
