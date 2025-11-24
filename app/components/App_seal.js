
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
// import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import Item from './app/components/Item';
import Pill from './app/components/Pill';
// import Pill from './components/Pill';
import Card from './app/components/Card';
import TabBarItem from './app/components/TabBarItem';
import Banner from './app/components/Banner';

const App = () => {
  return (
    
      <ScrollView contentContainerStyle={styles.container}>
        <Item />
        {/* <Pill labelText="Favorites" iconUri="https://www.svgrepo.com/show/13691/star.svg" /> */}
         <Pill labelText="Favoritesy" />
         <Card imageuri="https://seal-img.nos-jd.163yun.com/obj/w5rCgMKVw6DCmGzCmsK-/44112149422/2834/579c/b179/dce687678851296a41bfd5eb4b6531c5.jpg"/>
      <View  style={styles.Banner}><Banner /></View>
        <TabBarItem  />
      </ScrollView>
    
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: 20,
  },
  Banner:{
    bottom: 0 ,
    alignItems: 'center',
    justifyContent: 'center',
    left: -170,

  },
});

export default App;
