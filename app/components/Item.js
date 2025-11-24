
import React from 'react';
import { StyleSheet, View, Text, ImageBackground } from 'react-native';
import { useTheme } from '@react-navigation/native';

const Item = (props) => {
  const { style, imageSource } = props;
  // const { colors } = useTheme();
  return (
    <View style={[style, styles.item_1]}>
      <ImageBackground
        style={styles.image}
        imageStyle={styles.image_image}
        // source={imageSource }
        source={{ uri: imageSource }}
      />
      <Text
        style={[
          styles.text_1,
          {
            color: '#161823',
          },
        ]}>
        Titleyy
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  item_1: {
    width: 76,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
    borderRadius: 4,
  },
  image: {
    width: 76,
    height: 76,
    flexShrink: 0,
    overflow: 'hidden',
    marginHorizontal: 8,
  },
  image_image: {
    borderRadius: 38,
     rowGap:18,
  },
  text_1: {
    width: 76,
    flexShrink: 0,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: 'Inter',
    fontWeight: '500',
    lineHeight: 20,
    letterSpacing: 0.15,
    color: '#161823',
  },
});

export default Item;
