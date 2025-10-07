import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, Button } from 'react-native';
import { globalStyles, images } from '../styles/global';
import Card from '../shared/card';
import { useNavigation, useRoute } from '@react-navigation/native';//new way
import TestContext from './TestContext';
import ThemeContextProvider from '../contexts/ThemeContext';

export default function ReviewDetails() {
  const navigation = useNavigation();
  const route = useRoute();
  // const rating = navigation.getParam('rating');//old way
  const rating = route.params.rating;//new way

  const [count, setCount] = useState(0);
  useEffect(() => {
    // Use `setOptions` to update the button that we previously specified
    // Now the button includes an `onPress` handler to update the count
    navigation.setOptions({
      headerRight: () => (
        <Button onPress={() => setCount((c) => c + 1)} title="Update count" />
      ),
    });
  }, [navigation]);
  
  return (
    <View style={globalStyles.container}>
      <Card>
        <Text style={globalStyles.titleText}>
          { route.params.title }
        </Text>
        <Text>{ route.params.body }</Text>
        <View style={styles.rating}>
          <Text>GameZone rating: </Text>
          <Image style={{width: '100%', height: '100%'}} resizeMode="contain" source={images.ratings[rating]} />
        </View>
        <Text>Count: {count}</Text>
      </Card>
      <TouchableOpacity onPress={() => navigation.navigate('About')}>
        <Card>
          <Text style={globalStyles.titleText}>Go to About</Text>
        </Card>
      </TouchableOpacity>

      <ThemeContextProvider>
        <TestContext />
      </ThemeContextProvider>
      

    </View>
  );
}

const styles = StyleSheet.create({
  rating: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 16,
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  }
});