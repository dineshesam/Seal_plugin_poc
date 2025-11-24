import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


const Pill = ({ IconComponent, label }) => (
  <View style={styles.container}>
    <IconComponent width={30} height={30} style={styles.icon} />
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 4,
    paddingRight: 9,
    paddingBottom: 4,
    paddingLeft: 9,
    gap: 10,
    flexShrink: 0,
    overflow: 'hidden',
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: '#e6e6e6',
  },
  icon: {
    width: 18, height: 18, position: 'relative', flexShrink: 0, marginTop: 0, marginRight: 0, marginBottom: 0, marginLeft: 0 
  },
  label: {
    flexShrink: 0, fontSize: 14, fontFamily: 'Inter', fontWeight: '500', lineHeight: 22, color: 'rgba(0, 0, 0, 0.89)', overflow: 'hidden' 
  },
});

export default Pill;
