import React, { useState } from 'react';

import { StyleSheet, View, Text, ScrollView, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
// import { Avatar, Badge, Icon, withBadge, ListItem } from 'react-native-elements';

export default function HighlighterCard({ category, handleDeleteCategory }) {
  let [show, setShow] = useState(true);

  return (
    <View>
      <View key={category.id} style={show?{borderWidth: 1, borderStyle: 'dotted', borderRadius: 10, marginBottom: 4 }:{display: 'none'}}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
          {/* <Avatar rounded size={24} title={highlighter.name[0].toUpperCase()} containerStyle={{flex: 1, backgroundColor: '#d2d43d'}} /> */}
          <Text style={{fontSize: 24, flex: 10, marginLeft: 10}}>{category.name}</Text>
          <MaterialIcons 
            name='delete'
            size={24}
            style={{ flex: 1 }}
            onPress={(e) => { setShow(false); handleDeleteCategory(category.id) }}
          />
        </View>
        <View>
          <Text style={{fontSize: 24}}>{String(category.level)}</Text>
          {/* <Avatar rounded icon={{ name: 'home' }} /> */}
          {/* <Avatar source={{uri: require('../assets/heart_logo.png')}}></Avatar> */}
          {/* <ListItem>
            <Avatar
              title='MD'
              source={{ uri: require('../assets/heart_logo.png') }}
            />
            <ListItem.Content>
              <ListItem.Title>name</ListItem.Title>
            </ListItem.Content>
            <ListItem.Chevron/>
          </ListItem> */}
        </View>
      </View>
    </View>
  )
}