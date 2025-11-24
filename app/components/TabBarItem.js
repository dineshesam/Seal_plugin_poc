import React from 'react';
import { StyleSheet, View } from 'react-native'; // or 'react-native' if not targeting web
import { absoluteFill } from 'react-native/types_generated/Libraries/StyleSheet/StyleSheetExports';

const TabBarItem = ({ style, Icon }) => {
  return (
    <View style={[style, styles.tab_bar_item_1]}>
      {Icon && <Icon style={styles.icon_tab_home_fill} />}
    </View>
  );
};

const styles = StyleSheet.create({
  tab_bar_item_1: {
   
    backgroundColor:'yellow',
   
    width: 100,
    height: 100,
  },
  icon_tab_home_fill: {
    width: 24,
    height: 100,
    position: 'relative',
   
  },
});

export default TabBarItem;
