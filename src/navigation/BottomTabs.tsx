import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import TasksContainer from '../screens/Tasks/Tasks.container';
import ChecklistsContainer from '../screens/Checklists/Checklists.container';
import ProfileScreen from '../screens/Profile/Profile.screen';
import SettingsContainer from '../screens/Settings/Settings.container';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarStyle: {
          height: 55,
          paddingBottom: 5,
        },
      }}
    >
      <Tab.Screen
        name="Tasks"
        component={TasksContainer}
        options={{
          title: 'Tasks',
        }}
      />

      <Tab.Screen
        name="Checklists"
        component={ChecklistsContainer}
        options={{
          title: 'Checklists',
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
        }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsContainer}
        options={{
          title: 'Settings',
        }}
      />
    </Tab.Navigator>
  );
}
