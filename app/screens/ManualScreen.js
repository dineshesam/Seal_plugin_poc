import React from 'react';
import { ScrollView, View, TextInput, StyleSheet , Button ,TouchableOpacity,Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Banner from '../manual_components/Banner';
import Pill from '../manual_components/Pill';
import TabBarItem from '../manual_components/TabBarItem';
import Card from '../manual_components/Card';
import CircleItem from '../manual_components/CircleItem';
import FavoriteIcon from '../../assets/icons/FavoriteIcon';
import Rectangleitem from '../components/Rectangleitem';
import SelectButton from '../components/SelectButton';
import SelectButton1 from '../components/SelectButton1';
import TopTabs from '../manual_components/TopTabs';
// import TabBarItem from '../manual_components/TabBarItem';
// import FavoriteIcon from '../../assets/icons/FavoriteIcon';




const ManualScreen = ({navigation}) => {
  return (
    <ScrollView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TextInput style={styles.searchInput} placeholder="Search" />
        <Icon name="heart-outline" size={24} style={styles.icon} />
        <Icon name="time-outline" size={24} style={styles.icon} />
        <Icon name="person-outline" size={24} style={styles.icon} />
      </View>

      <View style={styles.pills}>

        <Pill IconComponent={FavoriteIcon} label="Favorites" />


      </View>

      {/* Banner */}
      {/* <Banner title="Banner Title" imageUri="https://m.media-amazon.com/images/M/MV5BYWNlNjU3ZTItYTY3Mi00YTU1LTk4NjQtYjQ3MjFiNjcyODliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" /> */}
      {/* <Rectangleitem/> */}
      {/* <SelectButton/> */}
      <SelectButton1/>
      <TopTabs/>
     

      <View style={styles.items}>
        <Card imageUri="https://seal-img.nos-jd.163yun.com/obj/w5rCgMKVw6DCmGzCmsK-/44112149422/2834/579c/b179/dce687678851296a41bfd5eb4b6531c5.jpg" brand="Brand A" name="Product A" price="$10.99" />
        <Card imageUri="https://seal-img.nos-jd.163yun.com/obj/w5rCgMKVw6DCmGzCmsK-/44112149422/2834/579c/b179/dce687678851296a41bfd5eb4b6531c5.jpg" brand="Brand B" name="Product B" price="$12.49" />
        
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <CircleItem
          imageUri="https://m.media-amazon.com/images/M/MV5BYWNlNjU3ZTItYTY3Mi00YTU1LTk4NjQtYjQ3MjFiNjcyODliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
          label="Title1"
        />
        <CircleItem
          imageUri="https://m.media-amazon.com/images/M/MV5BYWNlNjU3ZTItYTY3Mi00YTU1LTk4NjQtYjQ3MjFiNjcyODliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
          label="Title2"
        />
        <CircleItem
          imageUri="https://seal-img.nos-jd.163yun.com/obj/w5rCgMKVw6DCmGzCmsK-/44112149613/8c94/ed7b/e847/31e9049bd3638f898d30e31250d9138d.jpg"
          label="Title3"
        />

      </View>


      {/* Tab Bar */}
      {/* <View style={styles.tabBar}>
        <TabBarItem />
        <TabBarItem />
        <TabBarItem />
      </View> */}
      <Button
        title = "Go to SealScreen"
        onPress ={() => navigation.navigate("Seal")} 
      />
    <TouchableOpacity onPress={() => navigation.navigate("Seal")}>
       <Text>Go to SealScreen</Text>
            </TouchableOpacity>
            <View style={styles.tabBar}>
        <TabBarItem IconComponent = {FavoriteIcon} label="Home" />
        <TabBarItem IconComponent = {FavoriteIcon}  label="Menu"/>
        <TabBarItem IconComponent = {FavoriteIcon}  label="Contact"/>
       
      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  topBar: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  searchInput: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8 },
  icon: { marginLeft: 12 },
  pills: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  items: { gap: 16 ,backgroundColor: 'lightblue', width: "100%", flexDirection: 'row',justifyContent:'center'},
  tabBar: { flexDirection: 'row',backgroundColor: 'blue', justifyContent: 'space-around', marginTop: 20,height:60},
});

export default ManualScreen;