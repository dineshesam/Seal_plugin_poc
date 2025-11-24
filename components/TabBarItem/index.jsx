import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgUri } from 'react-native-svg';

const TabBarItem = (props) => {
  const { style } = props;

  return (
    <View style={[style, styles.tab_bar_item_1]}>
      <SvgUri style={styles.icon_tab_home_fill}></SvgUri>
    </View>
  );
};

const styles = StyleSheet.create({
  tab_bar_item_1: { display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingTop: 12, paddingRight: 26, paddingBottom: 8, paddingLeft: 26, gap: 10, flexShrink: 0 },
  icon_tab_home_fill: { width: 24, height: 24, position: 'relative', flexShrink: 0, marginTop: 0, marginRight: 0, marginBottom: 0, marginLeft: 0 },
});

export default TabBarItem;
