// navigation/MainTabNavigator.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import screens directly to avoid nested navigators
import HomePage from '../pages/HomePage';
import SearchPage from '../pages/SearchPage';
import ProfilePage from '../pages/ProfilePage';

const Tab = createBottomTabNavigator();

const MainTabNavigator = ({ onLogout }: { onLogout?: () => void }) => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#C4DAD2',
          borderWidth: 1,
          borderColor: '#16423C',
          height: 70,
          marginHorizontal: 20,
          marginBottom: insets.bottom + 20,
          paddingBottom: 5,
          paddingTop: 5,
          borderRadius: 15,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: '#16423C',
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
        },
        lazy: true, // Enable lazy loading
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomePage}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/home.png')}
              style={{
                width: 27,
                height: 29,
                tintColor: '#16423C',
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Learning"
        component={HomePage} // Replace with actual Learning screen
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/learning.png')}
              style={{
                width: 27,
                height: 29,
                tintColor: '#16423C',
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Download"
        component={HomePage} // Replace with actual Download screen
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/download.png')}
              style={{
                width: 27,
                height: 29,
                tintColor: '#16423C',
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/earchforfooter.png')}
              style={{
                width: 27,
                height: 29,
                tintColor: '#16423C',
              }}
              resizeMode="contain"
            />
          ),
        }}
      >
        {(props: any) => (
          <SearchPage
            {...props}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Tab.Screen>
      <Tab.Screen
        name="Profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/profile.png')}
              style={{
                width: 27,
                height: 29,
                tintColor: '#16423C',
              }}
              resizeMode="contain"
            />
          ),
        }}
      >
        {(props: any) => (
          <ProfilePage
            {...props}
            onBack={() => props.navigation.goBack()}
            onLogout={onLogout}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default MainTabNavigator;