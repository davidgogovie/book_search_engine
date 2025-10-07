import React, { useEffect, useState } from 'react';

import { StyleSheet, View, Text, ScrollView, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { colors } from '../styles/colors';
import { MaterialIcons } from '@expo/vector-icons';
// import { Avatar, Badge, Icon, withBadge, ListItem } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';//new way

let counter = 0;
export default function ChapterCard({ jumpTo, number, more, expandedValues, expandedValues2, handleExpandedValues, handleExpandedValues2, searchTermP, handleSetSearchTermP, getContent, content, displayUri, item, items, options, mainposition, global }) {
  // console.log('-----------ChapterCard------------');
  // console.log('ChapterCard');
  // console.log(expandedValues);
  // console.log(expandedValues2);

  // let currentCategoryItems;
  // if(more){
  //     currentCategoryItems = expandedValues2[1];
  //     // currentCategoryItems = expandedValues2[1].filter(v=>v.category && v.category.toLowerCase() === item.category.toLowerCase());
  // }else{
  //     currentCategoryItems = expandedValues2[1].filter(v=>v.category && v.category.toLowerCase() === item.category.toLowerCase());
  // }

  // // get preserved chapters
  // let preservedChapterIndex = 0;
  // for(let i = 0; i < expandedValues2[4].length; i++){
  //   if(expandedValues2[4][i].category.toLowerCase() === item.category.toLowerCase()){
  //     if(expandedValues2[4][i].id === item.id){
  //       for(let j = 0; j < expandedValues2[4][i].chapters.length; j++){
  //         if(expandedValues2[4][i].chapters[j]) preservedChapterIndex = j;
  //       }
  //     }
  //   }
  // };

  let currentItemChapters = expandedValues2[4].filter(v=>v.category.toLowerCase() === item.category.toLowerCase())[number].chapters;
  let currentItemParagraphs = expandedValues2[4].filter(v=>v.category.toLowerCase() === item.category.toLowerCase())[number].paragraphs;
  let currentItemChaptersMatched = expandedValues2[4].filter(v=>v.category.toLowerCase() === item.category.toLowerCase())[number].chaptersMatched;//available only after a search
  
  // get preserved chapters
  let preservedChapterIndex = 0;
  for(let j = 0; j < currentItemChapters.length; j++){
    if(currentItemChapters[j].open) preservedChapterIndex = j;
  }

  let chapters;
  let paragraphs;
  let matches;
  let m;
  chapters = item.chapters && item.chapters.split(',');
  paragraphs = item.paragraphs && item.paragraphs.split(',');
  matches = (item.matches && item.matches.length>0 && item.matches[0]) && item.matches[0].matches;
  m = (item.matches && item.matches.length>0 && item.matches[0]) && item.matches[0].matches;
  // console.log(item);
  // console.log(items);
  // alert(m);
  let showParagraphs2 = chapters && chapters.map((chapter)=>false);
  let [show, setShow] = useState(true);
  let [showItems, setShowItems] = useState(expandedValues2[0]);
  let [showChapters, setShowChapters] = useState(currentItemChapters[preservedChapterIndex]);
  let [showParagraphs, setShowParagraphs] = useState(expandedValues2[2]);//currentItemParagraphs[0]
  let [showMatches, setShowMatches] = useState(expandedValues2[3]);
  // let [showParagraphs, setShowParagraphs] = useState(true);
  // let [showMatches, setShowMatches] = useState(true);
  let [chapterCounter, setChapterCounter] = useState(preservedChapterIndex);
  let [paragraphCounter, setParagraphCounter] = useState(0);

  // useEffect(() => {
  //   // console.log('chaptercard useEffect for ');
  // }, [counter, showItems, showChapters, showParagraphs, showMatches])

  // useEffect(() => {
  //   console.log('chaptercard useEffect for paragraphCounter');
  // }, [paragraphCounter])

  let index = chapterCounter;
  // let index2 = paragraphCounter;
  let chapter;
  
  let handleChapterCounter = (e, arg) => {
    let counter = chapterCounter;
    if(arg.direction === 1){
      if(counter < currentItemChapters.length - 1) counter = counter + 1;
    }else{
      if(counter > 0) counter = counter - 1;
    }

    // preserve chapters
    for(let i = 0; i < expandedValues2[4].length; i++){
      if(expandedValues2[4][i].category.toLowerCase() === item.category.toLowerCase()){
        if(expandedValues2[4][i].id === item.id){
          expandedValues2[4][i].chapters[chapterCounter].open = !expandedValues2[4][i].chapters[chapterCounter].open;
          expandedValues2[4][i].chapters[counter].open = !expandedValues2[4][i].chapters[counter].open;
        }
      }
    };

    setChapterCounter(counter);
  }

  let handleShowMatches = (e, index, index2, chapterParagraphIndex) => {
    // let a = [...currentItemParagraphs[index]];
    // a[chapterParagraphIndex] = {paragraphIndex: index2, open: !a[chapterParagraphIndex].open};
    // currentItemParagraphs[index] = [...a];

    // currentItemParagraphs[index][chapterParagraphIndex].open = !currentItemParagraphs[index][chapterParagraphIndex].open;
    
    // preserve paragraphs
    for(let i = 0; i < expandedValues2[4].length; i++){
      if(expandedValues2[4][i].category.toLowerCase() === item.category.toLowerCase()){
        if(expandedValues2[4][i].id === item.id){
          expandedValues2[4][i].paragraphs[index][chapterParagraphIndex].open = !expandedValues2[4][i].paragraphs[index][chapterParagraphIndex].open;
        }
      }
    };
    
    // console.log('------currentItemParagraphs');
    // console.log(currentItemParagraphs);
    // console.log('------expandedValues2------- ' + index + ' : ' + index2 + ' : ' + chapterParagraphIndex);
    // console.log(expandedValues2);
    
    setParagraphCounter(paragraphCounter + 1);
  }

  let ret = () => {
    if(chapters){
      if(item.matches&&item.matches.length>0&&item.matches[0].matches.length>0){
        chapter = chapters[index];
        // console.log('------preservedChapterIndex');
        // console.log(preservedChapterIndex)
        // console.log(chapterCounter);
        // console.log(index);
        // console.log(showChapters);
        // if( (showChapters && chapters[index+1] && index+1 < chapters.length && item.matches&&!item.matches.length>0) || (showChapters && chapters[index+1] && index+1 < chapters.length && item.matches&&item.matches.length>0&&item.matches[0].matches.length>0 && item.matches[0].matches.findIndex((match)=>chapters[index+1] && index+1 < chapters.length && match && parseInt(chapters[index+1]) > match.start && parseInt(chapter) < match.start) !== -1 ) ){
        if( (showChapters && chapters[index+1] && index+1 < chapters.length) ){
          // console.log('came in oooooooooooooooooooooooooooooooo');
          return(
            <View key={index} style={{...styles.date, fontWeight:'bold', flexDirection: 'column'}}>
              <View key={chapter} style={show?(item.matches && item.matches.length>0)?{borderWidth: 1, borderStyle: 'dotted', borderRadius: 10, marginTop: 6}:{borderBottomWidth: 1, borderStyle: 'dotted', marginTop: 6}:{display: 'none'}}>
                
                <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', color: colors.decor[5], backgroundColor: colors.decor[10], borderBottomWidth: 1, borderStyle: 'dotted', borderColor: colors.decor[12]}}>
                  
                  <TouchableOpacity style={{fontSize: 24, flex: 8, borderRadius: 6}} onPress={(e) => { displayUri(item, items, {id: item.id, title: item.title, chapter: index, paragraph: -1, paragraphIndex: 0, chapterParagraphIndex: 0, chapterParagraph: -1, chapterParagraphs: [], mainposition, position: -1, start: 0, end: 0, from: 'Search', previousView: (item.matches && item.matches.length>0 && item.matches[0].matches && item.matches[0].matches.length>0)?'Matches':'Styled', view: (item.matches && item.matches.length>0 && item.matches[0].matches && item.matches[0].matches.length>0)?'Matches':'Styled'}, mainposition, -1, 'Display2'); jumpTo('display'); }}>
                    <Text style={{...styles.date, fontSize: 18, color: colors.decor[5]}}>Chapter {(index+1)}</Text>
                  </TouchableOpacity>
                  <View style={{flex: 4, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.decor[10], marginHorizontal: 20}}>
                    
                    <MaterialIcons 
                      name='navigate-before'
                      size={24}
                      style={{ flex: 2, borderLeftWidth: 1, borderStyle: 'dotted', borderColor: colors.decor[12] }}
                      onPress={(e) => { handleChapterCounter(e, {direction: -1}) }}
                    />
                    <MaterialIcons 
                      name='navigate-next'
                      size={24}
                      style={{ flex: 2, borderLeftWidth: 1, borderStyle: 'dotted', borderColor: colors.decor[12] }}
                      onPress={(e) => { handleChapterCounter(e, {direction: 1}) }}
                    />
                  </View>
                </View>
                {currentItemChaptersMatched && currentItemChaptersMatched[index].open?
                
                  <View style={showParagraphs?{display: 'flex', flexGrow: 1}:{display: 'none'}}>
                    {
                      paragraphs && paragraphs.map((paragraph, index2) => {

                        if((showParagraphs && paragraphs[index2+1] && index2+1 < paragraphs.length && item.matches&&item.matches.length>0&&item.matches[0].matches.length>0 && item.matches[0].matches.findIndex((match)=>paragraphs[index2+1] && index2+1 < paragraphs.length && match && parseInt(paragraphs[index2+1]) > match.start && parseInt(paragraph) < match.start) !== -1 ) && (showChapters && chapters[index+1] && index+1 < chapters.length && chapters[index+1] && index+1 < chapters.length && paragraph && parseInt(chapters[index+1]) > parseInt(paragraph) && parseInt(chapter) < parseInt(paragraph) )){
                          // let paragraphs2 = paragraphs;
                          // delete paragraphs[index2];
                          // let chapterParagraphIndex = currentItemParagraphs[index].findIndex(v=>v.paragraphIndex === index2);
                          let chapterParagraphIndex = currentItemParagraphs[index].filter(v=>v.paragraphIndex === index2)[0].index;
                          // console.log('chapterParagraphIndex: ' + chapterParagraphIndex + ' : ' + currentItemParagraphs[index][chapterParagraphIndex].open);
                          let total =  -1;
                          let paragraphMatchIndex = [];
                          return(
                            <View key={index2} style={{flexGrow: 1, flexDirection: 'column'}}>
                              <View key={paragraph} style={show?{display: 'flex', flexGrow: 1, borderBottomWidth: 1, borderStyle: 'dotted' }:{display: 'none'}}>
                                <View style={{flexDirection: 'row', alignItems: 'center', backgroundColor: colors.decor[10]}}>
                                  {/* <TouchableOpacity style={{fontSize: 24, flex: 10, marginLeft: 10}} onPress={(e) => { displayUri(item, items, {title: item.title, chapter: index, paragraph: -1, paragraphIndex: index2, chapterParagraphIndex: chapterParagraphIndex, chapterParagraph: -1, chapterParagraphs: [], mainposition, position: -1, start: 0, end: 0, from: 'Search', previousView: (item.matches && item.matches.length>0 && item.matches[0].matches && item.matches[0].matches.length>0)?'Matches':'Styled', view: (item.matches && item.matches.length>0 && item.matches[0].matches && item.matches[0].matches.length>0)?'Matches':'Styled'}, mainposition, -1, 'Display2') }}>
                                    <Text style={{...styles.date, color: colors.decor[5]}}>Paragraph {(index2+1)}</Text>
                                  </TouchableOpacity> */}
                                  <TouchableOpacity style={{fontSize: 24, flex: 10, marginLeft: 10}} onPress={(e) => { handleShowMatches(e, index, index2, chapterParagraphIndex) }}>
                                    <Text style={{...styles.date, color: colors.decor[5]}}>Paragraph {(index2+1)}</Text>
                                  </TouchableOpacity>
                                  <View style={{flex: 2, flexDirection: 'row', marginRight: 20}}>
                                    <MaterialIcons 
                                      name={currentItemParagraphs[index][chapterParagraphIndex].open?'expand-less':'expand-more'}
                                      size={24}
                                      style={{ flex: 2}}
                                      onPress={(e) => { handleShowMatches(e, index, index2, chapterParagraphIndex) }}
                                    />
                                  </View>
                                </View>

                                <View style={showMatches?{display: 'flex', flexGrow: 1}:{display: 'none'}}>
                                  {
                                    (currentItemParagraphs[index][chapterParagraphIndex].open && item.matches[0] && item.matches[0].matches && item.matches[0].matches.length>0) && item.matches[0].matches.map(({ match, start, end, position, id, title, page, paragraph2 }, index3) => {
                                      
                                      if(paragraphs[index2+1] && index2+1 < paragraphs.length && match && parseInt(paragraphs[index2+1]) > parseInt(start) && parseInt(paragraph) < parseInt(start)) {
                                        total = total + 1;
                                        paragraphMatchIndex.push(total);
                                        return(
                                        <View key={index3} style={{flexGrow: 1, borderTopWidth: 1, borderStyle: 'dotted', backgroundColor: index3%2===0?'#dddddd':null}}>
                                          <TouchableOpacity style={{fontSize: 24, flex: 10, marginLeft: 10}} onPress={()=>{ displayUri(item, items, {id: item.id, title: item.title, chapter: index, paragraph: -1, paragraphIndex: index2, chapterParagraphIndex: chapterParagraphIndex, chapterParagraph: -1, chapterParagraphs: [], paragraphMatchIndex: paragraphMatchIndex[paragraphMatchIndex.length-1], mainposition, position: index3, start, end, from: 'Search', previousView: 'Matches', view: 'Matches'}, mainposition, index3, 'Display2'); jumpTo('display'); } }>
                                            <Text style={{...styles.match, fontWeight:'light' }}>{content.slice(item.matches[0].matches[index3].start-30, item.matches[0].matches[index3].start)}<Text style={{...styles.match, fontWeight:'bold', backgroundColor: colors.secondary[11] }}>{content.slice(item.matches[0].matches[index3].start, item.matches[0].matches[index3].end)}</Text>{content.slice(item.matches[0].matches[index3].end, item.matches[0].matches[index3].end+30)}</Text>
                                            {/* <Text style={{...styles.match, fontWeight:'bold', backgroundColor: colors.secondary[11] }}>{content.slice(item.matches[0].matches[index3].start, item.matches[0].matches[index3].end)}</Text> */}
                                          </TouchableOpacity>
                                        </View>
                                        )
                                      }else{return(null)};
                                      
                                    })
                                  }
                                </View>

                              </View>
                            </View>
                          )
                        }else{return(null)};
                      })
                    }
                  </View>
                
                :null}
              </View>
            </View>
          )
        }else{return(null)}
      }else{
        return(
          chapters && chapters.map((chapter, index) => {
            if( (showChapters && chapters[index+1] && index+1 < chapters.length) ){
              return(
                <View key={index} style={{...styles.date, fontWeight:'bold', flexDirection: 'column'}}>
                  <View key={chapter} style={show?(item.matches && item.matches.length>0)?{borderWidth: 1, borderStyle: 'dotted', borderRadius: 10, marginTop: 6}:{borderBottomWidth: 1, borderStyle: 'dotted', marginTop: 6}:{display: 'none'}}>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', color: colors.decor[5], backgroundColor: colors.decor[10]}}>
                      <TouchableOpacity style={{fontSize: 24, flex: 10, borderRadius: 6}} onPress={(e) => { displayUri(item, items, {id: item.id, title: item.title, chapter: index, paragraph: -1, paragraphIndex: 0, chapterParagraphIndex: 0, chapterParagraph: -1, chapterParagraphs: [], mainposition, position: -1, start: 0, end: 0, from: 'Search', view: (item.matches && item.matches.length>0 && item.matches[0].matches && item.matches[0].matches.length>0)?'Matches':'Styled'}, mainposition, -1, 'Display2'); jumpTo('display'); }}>
                        <Text style={{...styles.date, fontSize: 18, color: colors.decor[5]}}>{"Chapter " + (index+1)}</Text>
                      </TouchableOpacity>
                    </View>
                    {/* <View style={showParagraphs?{display: 'flex'}:{display: 'none'}}>
                      {
                        paragraphs && paragraphs.map((paragraph, index2) => {

                          if((showParagraphs && paragraphs[index2+1] && index2+1 < paragraphs.length && item.matches&&item.matches.length>0&&item.matches[0].matches.length>0 && item.matches[0].matches.findIndex((match)=>paragraphs[index2+1] && index2+1 < paragraphs.length && match && parseInt(paragraphs[index2+1]) > match.start && parseInt(paragraph) < match.start) !== -1 ) && (showChapters && chapters[index+1] && index+1 < chapters.length && chapters[index+1] && index+1 < chapters.length && paragraph && parseInt(chapters[index+1]) > parseInt(paragraph) && parseInt(chapter) < parseInt(paragraph) )){
                            // let chapterParagraphIndex = currentItemParagraphs[index].findIndex(v=>v.paragraphIndex === index2);
                            let chapterParagraphIndex = currentItemParagraphs[index].filter(v=>v.paragraphIndex === index2)[0].index;
                            return(
                              <View key={index2} style={{...styles.child, flexDirection: 'column'}}>
                                <View key={paragraph} style={show?{display: 'flex', borderBottomWidth: 1, borderStyle: 'dotted' }:{display: 'none'}}>
                                  <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.decor[10]}}>
                                    <TouchableOpacity style={{fontSize: 24, flex: 10, marginLeft: 10}} onPress={(e) => { displayUri(item, items, {id: item.id, title: item.title, chapter: index, paragraph: -1, paragraphIndex: index2, chapterParagraphIndex: chapterParagraphIndex, chapterParagraph: -1, chapterParagraphs: [], mainposition, position: -1, start: 0, end: 0, from: 'Search', view: (item.matches && item.matches.length>0 && item.matches[0].matches && item.matches[0].matches.length>0)?'Matches':'Styled'}, mainposition, -1, 'Display2') }}>
                                      <Text style={{...styles.date, color: colors.decor[5]}}>{"Paragraph " + (index2+1)}</Text>
                                    </TouchableOpacity>
                                    <MaterialIcons 
                                      name={currentItemParagraphs[index][chapterParagraphIndex].open?'expand-less':'expand-more'}
                                      size={24}
                                      style={{ flex: 1 }}
                                      onPress={(e) => { handleShowMatches(e, index, index2, chapterParagraphIndex) }}
                                    />
                                  </View>
                                  <View style={showMatches?{display: 'flex'}:{display: 'none'}}>
                                    {
                                      (item.matches[0] && item.matches[0].matches && item.matches[0].matches.length>0) && item.matches[0].matches.map(({ match, start, end, position, id, title, page, paragraph2 }, index3) => {
                                        if(paragraphs[index2+1] && index2+1 < paragraphs.length && match && parseInt(paragraphs[index2+1]) > parseInt(start) && parseInt(paragraph) < parseInt(start)) {
                                          // delete m[index3];
                                          return(
                                          <View key={index3} style={{borderTopWidth: 1, borderStyle: 'dotted', backgroundColor: index3%2===0?'#dddddd':null}}>
                                            <TouchableOpacity style={{fontSize: 24, flex: 10, marginLeft: 10}} onPress={()=>{ displayUri(item, items, {id: item.id, title: item.title, chapter: index, paragraph: -1, paragraphIndex: index2, chapterParagraphIndex: chapterParagraphIndex, chapterParagraph: -1, chapterParagraphs: [], mainposition, position: index3, start, end, from: 'Search', view: 'Matches'}, mainposition, index3, 'Display2') } }>
                                              { <Text style={{...styles.match, fontWeight:'light' }}># {(index3+1)+'. '+(m.length>0?item.name + ' (' + 'c '+(index+1)+' : p '+(index2+1) + ')':null) }</Text> }
                                              <Text style={{...styles.match, fontWeight:'light' }}>{content.slice(item.matches[0].matches[index3].start-30, item.matches[0].matches[index3].start)}<Text style={{...styles.match, fontWeight:'bold', backgroundColor: colors.secondary[11] }}>{content.slice(item.matches[0].matches[index3].start, item.matches[0].matches[index3].end)}</Text>{content.slice(item.matches[0].matches[index3].end, item.matches[0].matches[index3].end+30)}</Text>
                                            </TouchableOpacity>
                                          </View>
                                          )
                                        }else{return(null)};
                                        
                                      })
                                    }
                                  </View>
                                </View>
                              </View>
                            )
                          }else{return(null)};
                        })
                      }
                    </View> */}
                  </View>
                </View>
              )
            }else{return(null)}
          })
        )
      }
    }else{
      return null;
    }
  }

  return (
    ret()
  )
}

const styles = StyleSheet.create({
  number:{
      fontSize: 20,
      fontWeight:'bold',
      color: colors.primary[10],
  },
  number2:{
      fontSize: 20,
      fontWeight:'bold',
      color: colors.primary[10],
  },
  title:{
      fontSize: 24,
      fontWeight:'bold',
      color: colors.primary[10],
  },
  title2:{
      fontSize: 24,
      fontWeight:'bold',
      color: colors.primary[10],
  },
  match:{
      fontSize: 18,
      // fontWeight:'bold',
      color: colors.primary[10],
  },
  date:{
      fontSize: 18,
      // fontWeight:'bold',
      color: colors.primary[10],
      marginHorizontal: 4,
  },
  details:{
      fontSize: 18,
      // fontWeight:'bold',
      color: colors.primary[10],
      // borderLeftWidth: 1,
      // borderStyle: 'dotted',
  },
  row:{
      flexDirection: 'row',
      justifyContent:'space-between',
      // height:56,
      // paddingLeft:25,
      // paddingRight:18,
      alignItems: 'baseline',

      // borderWidth: 1,
      // borderColor: '#dddddd',
      // borderRadius: 10,

      // backgroundColor: '#caa7a7',
      backgroundColor: '#eeeeee',
      // backgroundColor: '#c0c0c0',
  },
  row2:{
      flexDirection: 'row',
      justifyContent:'space-between',
      // height:56,
      // paddingLeft:25,
      // paddingRight:18,
      alignItems: 'baseline',

      // borderWidth: 1,
      // borderColor: '#dddddd',
      // borderRadius: 10,
      backgroundColor: '#f3f3f3',//dddddd//f3f3f3
      // backgroundColor: '#c0c0c0',
  },
  parentHr:{
      height:1,
      color: '#ffffff',
      width:'100%'
  },
  child:{
      // backgroundColor: '#ffffff',
      flexDirection: 'row',
      flexWrap: 'wrap',
      // padding:16,
  },
  childMore:{
      // backgroundColor: '#ffffff',
      // flexDirection: 'column',
      // flexWrap: 'wrap',
      // padding:16,
      flexDirection: 'row',
      justifyContent:'space-between',
      backgroundColor: '#eeeeee',
  },
  childMore2:{
      // backgroundColor: '#ffffff',
      // flexDirection: 'column',
      // flexWrap: 'wrap',
      // padding:16,
      flexDirection: 'row',
      justifyContent:'space-between',
      backgroundColor: '#f3f3f3',//dddddd//f3f3f3
  },
  childItem:{
      flexDirection: 'row',
      justifyContent:'space-between',
      borderStyle: 'dashed',
      borderRightWidth: 1,
      padding:2,
      // margin:2,
      // backgroundColor: '#c0c0c0',
  },
});