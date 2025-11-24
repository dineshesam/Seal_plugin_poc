
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
// import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
// import Item from './app/components/Item';
import Item from '../components/Item';
import Pill from '../components/Pill';
// import Pill from './components/Pill';
import Card from '../components/Card';
import TabBarItem from '../components/TabBarItem';
import Banner from '../components/Banner';
import FavoriteIcon from '../../assets/icons/FavoriteIcon';

const SealScreen = () => {
  return (
    
      <ScrollView contentContainerStyle={styles.container}>
        <View style={{ gap: 35,flexDirection: 'row', justifyContent: 'center', marginTop: 20}}>
        <Item imageSource = "https://m.media-amazon.com/images/M/MV5BYWNlNjU3ZTItYTY3Mi00YTU1LTk4NjQtYjQ3MjFiNjcyODliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"/>
        <Item imageSource = "https://seal-img.nos-jd.163yun.com/obj/w5rCgMKVw6DCmGzCmsK-/44112149422/2834/579c/b179/dce687678851296a41bfd5eb4b6531c5.jpg" />
        </View>
        {/* <Pill labelText="Favorites" iconUri="https://www.svgrepo.com/show/13691/star.svg" /> */}
         <Pill Icon = {FavoriteIcon} labelText="Favorites" />
         <Card imageuri="https://seal-img.nos-jd.163yun.com/obj/w5rCgMKVw6DCmGzCmsK-/44112149422/2834/579c/b179/dce687678851296a41bfd5eb4b6531c5.jpg"/>
      <View  style={styles.Banner}><Banner /></View>
      <View style={styles.tabBar}>
        <TabBarItem Icon ={FavoriteIcon} />
        <TabBarItem Icon ={FavoriteIcon} />
        <TabBarItem Icon ={FavoriteIcon} />
        <TabBarItem Icon ={FavoriteIcon} />

      
      </View>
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
   tabBar: { flexDirection: 'row',backgroundColor: 'blue', justifyContent: 'space-around', marginTop: 200,height:50},
});

export default SealScreen;
