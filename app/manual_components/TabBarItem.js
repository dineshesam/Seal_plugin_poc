import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

/**
 * Pill component that displays an icon and a label.
 * @param {React.Component} IconComponent - A React component representing an SVG icon.
 * @param {string} label - The text label to display below the icon.
 */

const TabBarItem = ({ IconComponent, label, onPress }) => (
  <TouchableOpacity style={styles.container} onPress={onPress}>
    {/* <Icon name={icon} size={24} /> */}
    <IconComponent width={30} height={30} backgroundColor ={'black'} style={styles.icon} />

    <Text style={styles.label}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 8,
    borderWidth: 1,
    borderColor: 'black',
    backgroundColor:'#eee'
  },
  label: {
    fontSize: 12,
    marginTop: 4,
    color:'black',
  },
});

export default TabBarItem;
