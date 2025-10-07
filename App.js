import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, SafeAreaView, View, ScrollView, Platform, Dimensions } from 'react-native';
// import { StyleSheet, Text, SafeAreaView, View, ScrollView, StatusBar } from 'react-native';
// import * as Font from 'expo-font';
// // import { AppLoading } from 'expo';
// import AppLoading from 'expo-app-loading';
// import Navigator from './routes/drawer';

// import HomeStack from './routes/homeStack';
// import AboutStack from './routes/aboutStack';
// import { NavigationContainer } from '@react-navigation/native';
// import { createDrawerNavigator } from '@react-navigation/drawer';

// // import Search from './pages/Search';
import Search2 from './pages/Search2';
// import Main2 from './pages/Main2';

// const Drawer = createDrawerNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Drawer.Navigator>
//         <Drawer.Screen name="HomeStack" component={HomeStack} />
//         <Drawer.Screen name="AboutStack" component={AboutStack} />
//       </Drawer.Navigator>
//       <StatusBar style="auto" hidden={false} />
//     </NavigationContainer>
//   );
// }

// export default function App() {
//   return (
//     <NavigationContainer>
//       <HomeStack />
//       <StatusBar style="auto" hidden={false} />
//     </NavigationContainer>
//   );
// }

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Search2 />
      <StatusBar style="auto" hidden={false} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    // backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    // paddingTop: 0,
    // paddingTop: 20,
    // paddingTop: StatusBar.currentHeight,
    width: '100%',
  },
});
