import React from 'react';
import { Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ManualScreen from './app/screens/ManualScreen';
import SealScreen from './app/screens/SealScreen';
import FavoriteIcon from './assets/icons/FavoriteIcon';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Manual"
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => {
            let iconSource;

            if (route.name === 'Manual') {
              return (
                <FavoriteIcon
                  width={24}
                  height={24}
                  fill={focused ? 'blue' : 'gray'}
                />
              );

            } else if (route.name === 'Seal') {
              iconSource = require('./assets/icons/Discover.png');
            }

            return (
              <Image
                source={iconSource}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? 'blue' : 'gray',
                }}
              />
            );
          },
          tabBarActiveTintColor: 'blue',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Manual" component={ManualScreen} />
        <Tab.Screen name="Seal" component={SealScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;
