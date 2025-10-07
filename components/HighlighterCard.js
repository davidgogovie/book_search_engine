import React, { useState } from 'react';

import { StyleSheet, View, Text, ScrollView, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
// import { Avatar, Badge, Icon, withBadge, ListItem } from 'react-native-elements';

export default function HighlighterCard({ index, highlighter, handleDelete, handleSetModalOpen, displayUri, item, items, options, remote }) {
  let [show, setShow] = useState(true);
  
  return (
    <View>
      <View key={highlighter.id} style={show?{borderWidth: 1, borderStyle: 'dotted', borderRadius: 10, marginBottom: 4 }:{display: 'none'}}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
          {/* <TouchableOpacity style={{flex: 20}} onPress={()=>{ handleSetModalOpen(false, 'Styled'); displayUri(item, items, {chapter: options.chapter, paragraph: -1, chapterParagraph: -1, chapterParagraphs: []}, options.mainposition, options.position, 'Display2') } }> */}
            <Text style={{fontSize: 24, flex: 20, marginLeft: 0, backgroundColor: highlighter.backgroundColor}}>{highlighter.name}</Text>
          {/* </TouchableOpacity> */}
          <MaterialIcons 
            name='delete'
            size={24}
            style={{ flex: 2 }}
            onPress={(e) => { setShow(false); handleDelete(highlighter.id) }}
          />
        </View>
        <View>
          {/* <Text style={{fontSize: 24}}>{String(highlighter.comment)}</Text> */}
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