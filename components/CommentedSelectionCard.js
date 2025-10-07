import React, { useState } from 'react';

import { StyleSheet, View, Text, ScrollView, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../styles/colors';
// import { Avatar, Badge, Icon, withBadge, ListItem } from 'react-native-elements';

export default function CommentedSelectionCard({ index, commentedSelection, handleDeleteCommentedSelection, handleStop, rangesCommented, rangesCommented2, rangesDataPartial, handleDataCounter, handleSetCurrentPosition, handleSetModalOpen, displayUri, item, items, options, remote, content, initials }) {
  let [show, setShow] = useState(true);
  let offset = parseInt(item.chapters.split(',')[options.chapter]);
  let ranges;
  // ranges = rangesCommented2;
  if(initials.useScrollView){ranges = initials.scrollViewData;}else{ranges = initials.flatListData;};
  // ranges = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;

  let rangesDataPartial2 = rangesDataPartial;

  let paragraphsBelowCurrent;
  let paragraph = 0;
  // paragraphsBelowCurrentChapter = item.paragraphs.split(',').filter(v=>parseInt(v) < parseInt(item.chapters.split(',')[options.chapter]));
  // paragraph = (paragraphsBelowCurrentChapter.length - 1) - 1;
  paragraphsBelowCurrent = item.paragraphs.split(',').filter(v=>parseInt(v) < parseInt(commentedSelection.end));
  paragraph = (paragraphsBelowCurrent.length - 1);
  commentedSelection.paragraphComputed = paragraph;
  
  return (
    <View>
      <View key={commentedSelection.id} style={show?{borderWidth: 4, borderStyle: 'dotted', borderRadius: 10, borderColor: colors.decor[11], marginBottom: 4 }:{display: 'none'}}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
          <Text style={{fontSize: 24, flex: 20, fontWeight:'light', marginLeft: 0, backgroundColor: colors.decor[11]}}>{String(remote?commentedSelection.comment.comment:commentedSelection.comment)}</Text>
          <MaterialIcons 
            name='delete'
            size={24}
            style={{ flex: 2 }}
            onPress={(e) => { setShow(false); handleDeleteCommentedSelection(commentedSelection.id, index) }}
            // onPress={(e) => { handleDeleteCommentedSelection(commentedSelection.id) }}
          />
        </View>
        <View style={show?{borderWidth: 4, borderStyle: 'dotted', borderRadius: 10, borderColor: colors.decor[11] }:{display: 'none'}}>
          {/* <TouchableOpacity onPress={()=>{ handleSetModalOpen(false, ''); displayUri(item, items, {chapter: options.chapter, paragraph: -1, chapterParagraph: -1, chapterParagraphs: []}, options.mainposition, options.position, 'Display2') } }> */}
          {/* <TouchableOpacity onPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start===parseInt(commentedSelection.start) - offset || item.end===parseInt(commentedSelection.end) - offset)); let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(commentedSelection.start)); handleSetModalOpen(false, 'single-commented'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented'}); displayUri(item, items, {title: options.title, chapter: parseInt(commentedSelection.chapter), paragraph: parseInt(commentedSelection.paragraph), chapterParagraph: -1, chapterParagraphs: [], chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: actualIndex, view: options.view, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), from: options.from}, options.mainposition, actualIndex, 'Display2'); } } onLongPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start===parseInt(commentedSelection.start) - offset || item.end===parseInt(commentedSelection.end) - offset)); let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(commentedSelection.start)); handleSetModalOpen(false, 'double-commented'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented'}); displayUri(item, items, {title: options.title, chapter: parseInt(commentedSelection.chapter), paragraph: parseInt(commentedSelection.paragraph), chapterParagraph: -1, chapterParagraphs: [], chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: actualIndex, previousView: options.previousView, view: options.view, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), from: options.from}, options.mainposition, actualIndex, 'Display2'); } }> */}
          {/* <TouchableOpacity onPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start===parseInt(commentedSelection.start) - offset || item.end===parseInt(commentedSelection.end) - offset)); let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(commentedSelection.start)); handleSetModalOpen(false, 'single-commented'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented'}); handleSetCurrentPosition({direction: 0, position: actualIndex, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented', line: ranges[actualIndex].line, y: ranges[actualIndex].y}); } } onLongPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start===parseInt(commentedSelection.start) - offset || item.end===parseInt(commentedSelection.end) - offset)); let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(commentedSelection.start)); handleSetModalOpen(false, 'double-commented'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented'}); handleSetCurrentPosition({direction: 0, position: actualIndex, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented', line: ranges[actualIndex].line, y: ranges[actualIndex].y}); } }> */}
          <TouchableOpacity onPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start <= parseInt(commentedSelection.start) - offset)); if(actualIndex === -1) actualIndex = 0; let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(commentedSelection.start)); handleSetModalOpen(false, 'single-commented'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented'}); handleSetCurrentPosition({direction: 0, position: actualIndex, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented', line: ranges[actualIndex].line, y: ranges[actualIndex].y}); } } onLongPress={()=>{ let actualIndex = ranges.findLastIndex((item)=>(item.start <= parseInt(commentedSelection.start) - offset)); if(actualIndex === -1) actualIndex = 0; let dataCounter = rangesDataPartial2.findLastIndex(v=>v.start4 <= parseInt(commentedSelection.start)); handleSetModalOpen(false, 'double-commented'); handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented'}); handleSetCurrentPosition({direction: 0, position: actualIndex, startIndex: null, endIndex: null, start: parseInt(commentedSelection.start), end: parseInt(commentedSelection.end), viewTo: 'Commented', line: ranges[actualIndex].line, y: ranges[actualIndex].y}); } }>
            <Text style={{fontSize: 24, fontWeight:'light' }}>{String(commentedSelection.title)}</Text>
            <Text style={{fontSize: 24, fontWeight:'light' , flex: 10, marginLeft: 10}}>{String(item.name)} Chapter: {String(parseInt(commentedSelection.chapter) + 1)}</Text>
            {/* <Text style={{fontSize: 24, fontWeight:'light' }}>{'Start: ' + String(parseInt(commentedSelection.start)) + ' - ' + 'End: ' + String(parseInt(commentedSelection.end)) }</Text> */}
            <Text style={{fontSize: 24, fontWeight:'light' }}>{String(content.toString().slice(parseInt(commentedSelection.start) - parseInt(item.chapters.split(',')[parseInt(commentedSelection.chapter)]), parseInt(commentedSelection.end) - parseInt(item.chapters.split(',')[parseInt(commentedSelection.chapter)])))}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}