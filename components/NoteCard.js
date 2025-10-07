import React from 'react';

import { StyleSheet, View, Text, ScrollView, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
// import { Avatar, Badge, Icon, withBadge, ListItem } from 'react-native-elements';

export default function NoteCard({ note, handleDelete }) {

  return (
    <View>
      <View key={note.id} style={{borderWidth: 1, borderStyle: 'dotted', borderRadius: 10, marginBottom: 4 }}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
          {/* <Avatar rounded size={24} title={note.title[0].toUpperCase()} containerStyle={{ backgroundColor: '#d2d43d'}} /> */}
          <Text style={{fontSize: 24, flex: 10, marginLeft: 10}}>{note.name}</Text>
          <MaterialIcons 
            name='delete'
            size={24}
            style={{ flex: 1 }}
            onPress={() => handleDelete(note.id)}
          />
        </View>
        <View>
          <Text style={{fontSize: 24}}>{String(note.title)}</Text>
          {/* <Text style={{fontSize: 24}}>{ note.details.slice(0,1000) }</Text> */}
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