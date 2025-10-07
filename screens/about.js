import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { globalStyles } from '../styles/global';
import { useNavigation, useRoute } from '@react-navigation/native';//new way

export default function About() {
  const navigation = useNavigation();
  const route = useRoute();

  return (
    <View style={globalStyles.container}>
      <Text>About Screen {route.params.name}</Text>
    </View>
  );
}