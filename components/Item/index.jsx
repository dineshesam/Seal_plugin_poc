import React from 'react';
import { StyleSheet, View, Image, Text, ImageBackground } from 'react-native';
import { useTheme } from '@react-navigation/native';

const Item = (props) => {
  const { style } = props;
  const { colors } = useTheme();
  return (
    <View style={[style, styles.item_1]}>
      <ImageBackground
        style={styles.image}
        imageStyle={styles.image_image}></ImageBackground>
      <Text
        style={[
          styles.text_1,
          {
            color: colors.lightTextTextPrimary || '#161823',
          },
        ]}>
        Title
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  item_1: { width: 76, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 8, flexShrink: 0, borderRadius: 4 },
  image: { width: 76, height: 76, flexShrink: 0, overflow: 'hidden' },
  image_image: { borderRadius: 38 },
  text_1: { width: 76, flexShrink: 0, textAlign: 'center', fontSize: 14, fontFamily: 'Inter', fontWeight: '500', lineHeight: '140%', letterSpacing: '0.009700000286102295em', color: '#161823' },
});

export default Item;
