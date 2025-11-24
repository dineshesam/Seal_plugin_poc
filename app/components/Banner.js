import React from 'react';
import { StyleSheet, View, Image, Text, ImageBackground } from 'react-native';

const Banner = () => {
  return (
    <ImageBackground
      style={styles.banner}
      imageStyle={styles.banner_image}
      source={{ uri: 'https://seal-img.nos-jd.163yun.com/obj/w5rCgMKVw6DCmGzCmsK-/58438920697/0794/7c39/0a09/ccc1bdce8106875b1b8dba871ab6202d.png' }}
      resizeMode="cover">
      <Text style={styles.text}>Banner title</Text>
      <View style={styles.pagination}>
        <View style={styles.selected}></View>
        <View style={styles.default}></View>
        <View style={styles.default}></View>
        <View style={styles.default}></View>
        <View style={styles.default}></View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  banner: { position: 'absolute', width: '343', height: '136', top: 0, left: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minHeight: '100%' },
  banner_image: { borderRadius: 8 },
  text: {
    width: 146,
    position: 'absolute',
    top: '50%',
    left: 20,
    fontSize: 20,
    fontFamily: 'Inter',
    fontWeight: '600',
    lineHeight: '140%',
    
    color: '#000000',
    bottom: 'auto',
    height: 'max-content',
    marginTop: -14,
  },
  pagination: {
    position: 'absolute',
    top: 'auto',
    left: '50%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    overflow: 'hidden',
    right: 'auto',
    width: 'max-content',
    marginLeft: -22.5,
    bottom: 8,
  },
  selected: { width: 5, height: 5, flexShrink: 0, borderRadius: '50%', backgroundColor: 'rgba(0, 0, 0, 0.8)' },
  default: { width: 5, height: 5, flexShrink: 0, borderRadius: '50%', backgroundColor: 'rgba(0, 0, 0, 0.2)' },
});

export default Banner;
