import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

const SelectButton1 = () => {
  return (
    <View style={styles.frame_33748}>
      <View style={styles.frame_33754}>
        <Text style={styles.text}>Live</Text>
      </View>
      <Text style={styles.text_1}>Recorded</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  frame_33748: {
    height: 'auto',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 4,
    paddingRight: 4,
    paddingBottom: 4,
    paddingLeft: 4,
    gap: 10,
    borderRadius: 12,
    backgroundColor: '#f5f5f4',
    position: 'relative',
    width: 343,
    height: 40,
  },
  frame_33754: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    flexGrow: 1,
    width: 80,
    height:32,
    alignSelf: 'stretch',
    overflow: 'hidden',
    borderRadius: 8,
    backgroundColor: '#75563b',
    position: 'relative',
  },
  text: { flexGrow: 1, width: 0, textAlign: 'center', fontSize: 14, fontFamily: 'Montserrat', fontWeight: '600', lineHeight: '120%', color: '#ffffff' },
  text_1: { flexGrow: 1, width: 0, textAlign: 'center', fontSize: 14, fontFamily: 'Montserrat', fontWeight: '400', lineHeight: '120%', color: '#2c2016' },
});

export default SelectButton1;
