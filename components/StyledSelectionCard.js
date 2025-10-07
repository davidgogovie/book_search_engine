import React, { useState } from 'react';

import { StyleSheet, View, Text, ScrollView, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
// import { Avatar, Badge, Icon, withBadge, ListItem } from 'react-native-elements';
import { colors } from '../styles/colors';

export default function StyledSelectionCard({ index, styledSelection, handleDeleteStyledSelection, handleStop, rangesStyled, rangesStyled2, rangesDataPartial, handleDataCounter, handleSetCurrentPosition, handleSetModalOpen, displayUri, item, items, options, remote, content, initials, highlighters }) {
  let [show, setShow] = useState(true);
  // alert('options.position: ' + options.position);
  let offset = parseInt(item.chapters.split(',')[options.chapter]);
  let ranges;
  // ranges = rangesStyled2;
  if(initials.useScrollView){ranges = initials.scrollViewData;}else{ranges = initials.flatListData;};
  // ranges = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;

  let rangesDataPartial2 = rangesDataPartial;

  let paragraphsBelowCurrent;
  let paragraph = 0;
  // paragraphsBelowCurrentChapter = item.paragraphs.split(',').filter(v=>parseInt(v) < parseInt(item.chapters.split(',')[options.chapter]));
  // paragraph = (paragraphsBelowCurrentChapter.length - 1) - 1;
  paragraphsBelowCurrent = item.paragraphs.split(',').filter(v=>parseInt(v) < parseInt(styledSelection.end));
  paragraph = (paragraphsBelowCurrent.length - 1);
  styledSelection.paragraphComputed = paragraph;

  // console.log('StyledSelectionCard rangesDataPartial2:');
  // console.log(rangesDataPartial2);
  // console.log(styledSelection);

  let highlighters2;
  let name2;
  let name;
  if(!remote){
    highlighters2 = highlighters.filter((item)=>item.highlighter===styledSelection.highlighter);
    name2 = (highlighters2 && highlighters2.length > 0)?highlighters2[0].name:styledSelection.highlighter;
  }
  name = styledSelection.highlighter?(String(remote?styledSelection.highlighter.name:name2)):null;
  // alert('styledSelection Card: ' + name)

  // console.log(rangesStyled);
  // console.log(rangesStyled2);
  // console.log(styledSelection);
  return (
    <View>
      <View key={styledSelection.id} style={show?{borderWidth: 4, borderStyle: 'dotted', borderRadius: 10, borderColor: styledSelection.highlighter?(String(remote?styledSelection.highlighter.backgroundColor:styledSelection.highlighter)):null, marginBottom: 4 }:{display: 'none'}}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
          {/* <Avatar rounded size={24} title={highlighter.name[0].toUpperCase()} containerStyle={{flex: 1, backgroundColor: '#d2d43d'}} /> */}
          <Text style={{fontSize: 24, flex: 20., fontWeight:'light', marginLeft: 0, backgroundColor: styledSelection.highlighter?(String(remote?styledSelection.highlighter.backgroundColor:styledSelection.highlighter)):null}}>{ String(name) }</Text>
          <MaterialIcons 
            name='delete'
            size={24}
            style={{ flex: 2 }}
            onPress={(e) => { setShow(false); handleDeleteStyledSelection(styledSelection.id, index) }}
            // onPress={(e) => { handleDeleteStyledSelection(styledSelection.id) }}
          />
        </View>
        <View style={show?{borderWidth: 4, borderStyle: 'dotted', borderRadius: 10, borderColor: styledSelection.highlighter?(String(remote?styledSelection.highlighter.backgroundColor:styledSelection.highlighter)):null }:{display: 'none'}}>
          {/* <TouchableOpacity onPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start===parseInt(styledSelection.start) - offset || item.end===parseInt(styledSelection.end) - offset)); let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(styledSelection.start)); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(styledSelection.start), end: parseInt(styledSelection.end), viewTo: 'Styled'}); handleSetModalOpen(false, 'single-styled'); displayUri(item, items, {title: options.title, chapter: parseInt(styledSelection.chapter), paragraph: parseInt(styledSelection.paragraph), chapterParagraph: -1, chapterParagraphs: [], chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: actualIndex, view: options.view, start: parseInt(styledSelection.start), end: parseInt(styledSelection.end), from: options.from}, options.mainposition, actualIndex, 'Display2'); } } onLongPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start===parseInt(styledSelection.start) - offset || item.end===parseInt(styledSelection.end) - offset)); let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(styledSelection.start)); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(styledSelection.start), end: parseInt(styledSelection.end), viewTo: 'Styled'}); handleSetModalOpen(false, 'double-styled'); displayUri(item, items, {title: options.title, chapter: parseInt(styledSelection.chapter), paragraph: parseInt(styledSelection.paragraph), chapterParagraph: -1, chapterParagraphs: [], chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: actualIndex, previousView: options.previousView, view: options.view, start: parseInt(styledSelection.start), end: parseInt(styledSelection.end), from: options.from}, options.mainposition, actualIndex, 'Display2'); } }> */}
          <TouchableOpacity onPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start===parseInt(styledSelection.start) - offset || item.end===parseInt(styledSelection.end) - offset)); if(actualIndex === -1) actualIndex = 0; let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(styledSelection.start)); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(styledSelection.start), end: parseInt(styledSelection.end), viewTo: 'Styled'}); handleSetModalOpen(false, 'single-styled'); handleSetCurrentPosition({direction: 0, position: actualIndex, startIndex: null, endIndex: null, start: parseInt(styledSelection.start), end: parseInt(styledSelection.end), viewTo: 'Styled', line: ranges[actualIndex].line, y: ranges[actualIndex].y}); } } onLongPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start===parseInt(styledSelection.start) - offset || item.end===parseInt(styledSelection.end) - offset)); if(actualIndex === -1) actualIndex = 0; let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(styledSelection.start)); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(styledSelection.start), end: parseInt(styledSelection.end), viewTo: 'Styled'}); handleSetModalOpen(false, 'double-styled'); handleSetCurrentPosition({direction: 0, position: actualIndex, startIndex: null, endIndex: null, start: parseInt(styledSelection.start), end: parseInt(styledSelection.end), viewTo: 'Styled', line: ranges[actualIndex].line, y: ranges[actualIndex].y}); } }>
            <Text style={{fontSize: 24, fontWeight:'light' }}>{String(styledSelection.title)}</Text>
            <Text style={{fontSize: 24, fontWeight:'light' , flex: 10, marginLeft: 10}}>{String(item.name)} Chapter: { String(parseInt(styledSelection.chapter)+1) }</Text>
            {/* <Text style={{fontSize: 24, fontWeight:'light' }}>{'Start: ' + String(parseInt(styledSelection.start)) + ' - ' + 'End: ' + String(parseInt(styledSelection.end))}</Text> */}
            <Text style={{fontSize: 24, fontWeight:'light' }}>{String(content.toString().slice(parseInt(styledSelection.start) - parseInt(item.chapters.split(',')[parseInt(styledSelection.chapter)]), parseInt(styledSelection.end) - parseInt(item.chapters.split(',')[parseInt(styledSelection.chapter)])))}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}