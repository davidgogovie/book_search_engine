import React, { useState } from 'react';

import { StyleSheet, View, Text, ScrollView, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
// import { Avatar, Badge, Icon, withBadge, ListItem } from 'react-native-elements';
import { colors } from '../styles/colors';

export default function MatchCard({ index, match, handleMatches, handleStop, handleDataCounter, handleSetCurrentPosition, rangesMatched, rangesMatched2, rangesDataPartial, handleSetModalOpen, displayUri, item, items, options, remote, content, initials }) {
  let [show, setShow] = useState(true);
  let offset = parseInt(item.chapters.split(',')[options.chapter]);
  let ranges;
  // ranges = rangesMatched2;
  if(initials.useScrollView){ranges = initials.scrollViewData;}else{ranges = initials.flatListData;};
  // ranges = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;
    
  let rangesDataPartial2 = rangesDataPartial;

  let paragraphsBelowCurrent;
  let paragraph = 0;
  // paragraphsBelowCurrentChapter = item.paragraphs.split(',').filter(v=>parseInt(v) < parseInt(item.chapters.split(',')[options.chapter]));
  // paragraph = (paragraphsBelowCurrentChapter.length - 1) - 1;
  paragraphsBelowCurrent = item.paragraphs.split(',').filter(v=>parseInt(v) < parseInt(match.end));
  paragraph = (paragraphsBelowCurrent.length - 1);
  match.paragraphComputed = paragraph;
  
  // console.log('MatchCard-------rangesDataPartial2--------');
  // console.log(rangesDataPartial2);
  // console.log(match);

  return (
    <View>
      <View key={match.id+match.position+match.start} style={show?{borderWidth: 2, borderStyle: 'dotted', borderRadius: 10, marginBottom: 4 }:{display: 'none'}}>
        <View style={{marginLeft: 10}}>
          {/* <Text style={{fontSize: 24, backgroundColor: colors.secondary[11]}}>{ match.match }</Text>
          <Text style={{fontSize: 24}}>{String(match.match)}</Text>
          <Text style={{fontSize: 24}}>{'Start: ' + String(match.start) + ' - ' + 'End: ' + String(match.end)}</Text> */}
          {/* <TouchableOpacity onPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start<=match.start)); let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= match.start); handleSetModalOpen(false, 'single-matches'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: match.start, end: match.end, viewTo: 'Matches'}); displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: -1, chapterParagraph: -1, chapterParagraphs: [], chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: actualIndex, previousView: options.previousView, view: options.view, start: match.start, end: match.end, from: options.from}, options.mainposition, actualIndex, 'Display2'); } } onLongPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start<=match.start)); let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= match.start); handleSetModalOpen(false, 'double-matches'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: match.start, end: match.end, viewTo: 'Matches'}); displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: -1, chapterParagraph: -1, chapterParagraphs: [], chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: actualIndex, view: options.view, start: match.start, end: match.end, from: options.from}, options.mainposition, actualIndex, 'Display2'); } }> */}
          <TouchableOpacity onPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start<=match.start)); if(actualIndex === -1) actualIndex = 0; let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= match.start); handleSetModalOpen(false, 'single-matches'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: match.start, end: match.end, viewTo: 'Matches'}); handleSetCurrentPosition({direction: 0, position: actualIndex, startIndex: null, endIndex: null, start: match.start, end: match.end, viewTo: 'Matches', line: ranges[actualIndex].line, y: ranges[actualIndex].y}); } } onLongPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start<=match.start)); if(actualIndex === -1) actualIndex = 0; let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= match.start); handleSetModalOpen(false, 'double-matches'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: match.start, end: match.end, viewTo: 'Matches'}); handleSetCurrentPosition({direction: 0, position: actualIndex, startIndex: null, endIndex: null, start: match.start, end: match.end, viewTo: 'Matches', line: ranges[actualIndex].line, y: ranges[actualIndex].y}); } }>
            {/* <Text style={{fontSize: 24, fontWeight:'light' }}>{String(item.name)}</Text> */}
            {/* <Text style={{fontSize: 24, fontWeight:'light' }}>{String(match.title)}</Text> */}
            <Text style={{fontSize: 24, fontWeight:'light', backgroundColor: '#dddddd' }}>{String(index+1)}. {String(item.name)} Chapter: { String(options.chapter+1) }</Text>
            <Text style={{fontSize: 24, fontWeight:'light' }}>{String(content.toString().slice(match.start-30, match.start))}<Text style={{fontSize: 24, fontWeight:'light', backgroundColor: colors.secondary[11] }}>{String(content.toString().slice(match.start, match.end))}</Text>{String(content.toString().slice(match.end, match.end+30))}</Text>
          </TouchableOpacity>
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