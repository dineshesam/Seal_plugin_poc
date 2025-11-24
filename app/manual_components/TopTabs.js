import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
// import {s} from 'react-native-size-matters'
import {s, vs} from 'react-native-size-matters'
const tabsArr = ["Live", "Recorded"]
const ACTIVE_BG = "#75563B"
const ACTIVE_TEXT ="#FFFFFF"
const INACTIVE_TEXT = "#2C2016"

const TopTabs = () => {
   const [activeTab , setActiveTab] = useState("Recorded")
  return (
    <View style={styles.item}>
      {
        tabsArr.map((tabName) => {
            const isActive = activeTab ===tabName;
            return( <TouchableOpacity
            key={tabName}
            style={[styles.tabButton, isActive && {backgroundColor:ACTIVE_BG}]}
            onPress={()=> setActiveTab(tabName)}>
                <Text
                style={
                    isActive ? styles.activeText: styles.inActiveText
                }
                >
                    {tabName}
                </Text>

            </TouchableOpacity>
            );
        })
      }

    </View>
  )
}

export default TopTabs

const styles = StyleSheet.create({
item: { backgroundColor:"#F5F5F4", borderRadius: s(12),height: vs(48),flexDirection:"row",alignItems:"center",padding:s(4)},
tabButton:{height: vs(32),flex: 1, borderRadius:s(8),justifyContent:"center",alignItems:"center"},
activeText:{color:"#ffffff", fontSize: s(14),fontWeight:"semibold"
},
inActiveText:{color:INACTIVE_TEXT, fontSize: s(14),fontWeight:"semibold"},




})