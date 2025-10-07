import React from 'react';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function Header({ title, navigation }) {

  const openMenu = () => {
    navigation.openDrawer();
  }

  return (
    <View style={{flexDirection: 'row'}}>
    {/* <ImageBackground source={require('../assets/game_bg.png')} style={styles.header}> */}
      <MaterialIcons name='menu' size={20} onPress={openMenu} style={styles.icon} />
      <View style={styles.header}>
        <View style={styles.headerTitle}>
          <Text style={styles.headerText}>{title}</Text>
        </View>
        <Image source={require('../assets/book-search.png')} style={styles.headerImage} />
      </View>
    {/* </ImageBackground> */}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#9c5e5e',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#333333',
    letterSpacing: 1,
  },
  icon: {
    flex: 1,
    // position: 'absolute',
    // left: 16,
  },
  headerTitle: {
    flex: 10,
    flexDirection: 'row',
    // backgroundColor: '#9c5e5e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerImage: {
    flex: 1,
    width: 26,
    height: 26,
    marginHorizontal: 10
  },
});