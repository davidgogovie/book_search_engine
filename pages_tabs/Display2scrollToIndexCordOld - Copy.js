import React, { useEffect, useState, useRef, Component, useCallback } from 'react';
import { ActivityIndicator, StyleSheet, View, ScrollView, FlatList, SafeAreaView, Text, TextInput, Button, CheckBox, TouchableOpacity, TouchableHighlight, Pressable, Modal,
  TouchableWithoutFeedback, Keyboard, Alert, PanResponder, Dimensions, findNodeHandle, Platform, Image, ImageBackground } from 'react-native';
import { globalStyles } from '../styles/global';
import { colors } from '../styles/colors';
import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
// import { SelectableText } from "@astrocoders/react-native-selectable-text";
import { FormattedText } from 'react-native-formatted-text';
import ParsedText from 'react-native-parsed-text';
// import InputScrollView from 'react-native-input-scroll-view';
// import { SelectableText } from "react-native-selectable-text";
// import Clipboard from '@react-native-community/clipboard';
import * as Clipboard from 'expo-clipboard';
// import { useFonts } from "expo-font";
import TextHOC from './TextHOC';
import TextHOC2 from './TextHOC2';
// import Prompt from 'react-native-prompt';
// import { AlertPrompt } from 'react-native-alert-prompt';
// import TextInputState from 'react-native/lib/TextInputState';
// import TextInputState from 'react-native/Libraries/Components/TextInput/TextInputState';

import { useAnimatedRef } from 'react-native-reanimated';

import Range from '../components/Range';
import Highlighters from '../components/Highlighters';
import Search2 from './Search2';
import * as Speech from 'expo-speech';
import MediaControlCard from '../components/MediaControlCard';
// const env = require('../env')
import env from '../env';
import {ScrollViewIndicator} from '@fanchenbao/react-native-scroll-indicator';
import InputScrollView from 'react-native-input-scroll-view';
// import data from '../data/db.json';
import { useNavigation, useRoute } from '@react-navigation/native';//new way

// import { SelectList } from 'react-native-dropdown-select-list'
// import SelectDropdown from 'react-native-select-dropdown'
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// const drawerWidth = 480
const drawerWidth = 400
// let chapter = -1;
// let paragraph = -1;
let resultText;
let detailsOriginal;
let detailsReduced;
let contentBetweenTagsCP;
let obj;//for matches
let objTag = [];
let matchesGlobal = [];
// let styledSelectionsGlobal = [];
// let commentedSelectionsGlobal = [];
let styledSelectionsGlobal2 = [];
let commentedSelectionsGlobal2 = [];
let selectedSelectionsGlobal =[];
let selectedSelections = [];//would be generated
let nonGapsSelected = [];
let gapsSelected = [];
let selectedSelectionsGapsGlobal = [];
let textToSpeechGlobal;
let rangesSelected2Partial;
let rangesMatched2Partial;
let rangesStyled2Partial;
let rangesCommented2Partial;
let rangesDataPartial = [];
let rangesSelected2Refined;
let rangesMatched2Refined;
let rangesStyled2Refined;
let rangesCommented2Refined;
let rangesData = [];
let rangesSelected2 = [];//same as rangesSelected
let rangesMatched2 = [];//same as rangesMatched
let rangesStyled2 = [];//same as rangesStyled
let rangesCommented2 = [];//same as rangesCommented
let rangesCombined2 = [];
let rangesSelected3 = [];
let showSelected = 'none';
let SelectedComponents = [];//based on rangesSelected2
let MatchesComponents = [];//based on rangesMatched2
let StyledComponents = [];//based on rangesStyled2
let CommentedComponents = [];//based on rangesCommented2
// let selectedMeasuredCounter = 0;
// let matchesMeasuredCounter = 0;
// let styledMeasuredCounter = 0;
// let commentedMeasuredCounter = 0;
// let content = "";
// let contentReduced = "";
let selectedIndex = 0;
let selection = {};
let selectionOld = {};
let selected = [];
let selectedFresh = [];
let touchIndexCharactersOneLinePrevious = 0;
let touchIndexCharactersOneLine = 0;
let selectionStart = 0;
let selectionEnd = 0;
let selectionDifference = 20;
let linesPerPage = 0;
let charactersPerLine = 0;
let displayContentChange = 0;
let displayContentChangeRedundantCheck = 0;
let refDisplay;
let refDisplay2;
let refDisplayParent;
let refDisplayParent2;
// let ref;
// let ref2;
let keyText;
let ref = React.createRef();//useAnimatedRef();//useRef();
let refFlatList = React.createRef();
let refScrollView = React.createRef();
let ref2 = React.createRef();

// let refSelected = React.createRef([]);
// let refMatches = React.createRef([]);
// let refStyled = React.createRef([]);
// let refCommented = React.createRef([]);
let refSelected = [];
let refMatches = [];
let refStyled = [];
let refCommented = [];
let measured = {
  left: 0,
  top: 0,
  width: 0,
  height: 0,
};
let textContainerRefHandle;
let textContainerRefHandle2;

let refSelected2 = React.createRef();
let refMatches2 = React.createRef();
let refStyled2 = React.createRef();
let refCommented2 = React.createRef();

let refDisp = React.createRef();
let refDisp2 = React.createRef();
let refTextInput = React.createRef();
let refRangesMatched = [];
let touchIndex = {};
// let scrollToIndex = [];
let scrollToIndex = 590;
let AllCharsLayout = [];
// let scrollToIndexCord = {};//before it was object but now it is array and using AllCharsLayout instead
let scrollToIndexCord = [];
let scrollToIndexCordMain = {};
let scrollToIndexCordMain2 =[];
let scrollToIndexCordSelected =[];//View Component onLayout values
let scrollToIndexCordMatches =[];//View Component onLayout values
let scrollToIndexCordStyled =[];//View Component onLayout values
let scrollToIndexCordCommented =[];//View Component onLayout values
let scrollToIndexCordSelectedOthers =[];//View Component onLayout values not greater or equal to zero
let scrollToIndexCordMatchesOthers =[];//View Component onLayout values not greater or equal to zero
let scrollToIndexCordStyledOthers =[];//View Component onLayout values not greater or equal to zero
let scrollToIndexCordCommentedOthers =[];//View Component onLayout values not greater or equal to zero
let scrollToIndexCordSelected2 =[];//Text Component onTextLayout values
let scrollToIndexCordMatches2 =[];//Text Component onTextLayout values
let scrollToIndexCordStyled2 =[];//Text Component onTextLayout values
let scrollToIndexCordCommented2 =[];//Text Component onTextLayout values
let scrollToIndexCordSelected3 =[];//View Component sum of char width of its words
let scrollToIndexCordMatches3 =[];//View Component sum of char width of its words
let scrollToIndexCordStyled3 =[];//View Component sum of char width of its words
let scrollToIndexCordCommented3 =[];//View Component sum of char width of its words

let position=0;
let word="";
let start = 0;
let end = 2000;
let ourText;
let tagCP;
let tagC;
let tagP;
let tagCBD;
// let customFontFamily = null;
// let customFontSize = 24;//18
let customFontFamily;
let fs;//18,24,24
let fsBig;//24,34,24
let fsBigger;//30,44,24
let customFontSize;
let fsTag;
let fsTag2;
let fw = '30';
let fstyle = 'italic';
let marginV = 0;//2
let tagColor = colors.decor[6];
let nonTagColor = colors.decor[13];
let lineHeight = 32;//32//38//42
let letterSpacing = 0;
let bbw = 0;//border bottom width (2)
let bbs = 'dashed';//border bottom style
let tsc = colors.decor[11];//text shadow color. 11 or 14
let tso = {width: 2, height: 2}//text shadow offset
let tsr = 3//text shadow radius. 3 shows better on android or 0 shows better on web
let elv = 10//elevation

let AllChars = [];
for (let i = 32; i < 127; i++) AllChars.push(String.fromCharCode(i));
// AllChars.push(' ');AllChars.push('\\s');AllChars.push('\\n');
// console.log(AllChars);

// let fresh = {counter: 0, content: [], styledSelections: [], commentedSelections: [], textToSpeech: [], highlighters: [], availableVoices: []}

let isMounted = false;

function Display2(props) {
  // console.log('Display2:');
  // alert('Display2: ' + scrollToIndexCordStyled2.length + ' : ' + scrollToIndexCordMatches2.length);
  // console.log(props)
  // const route = useRoute();
  // const navigationOptions = route.params;//new way
  // navigationOptions.displayUri(navigationOptions.item, navigationOptions.items, navigationOptions.options, navigationOptions.mainposition, navigationOptions.index3, navigationOptions.screen);

  // let ref = useRef();
  // let ref2 = useRef();

  // let refSelected = useAnimatedRef([]);
  // let refMatches = useAnimatedRef([]);
  // let refStyled = useAnimatedRef([]);
  // let refCommented = useAnimatedRef([]);

  // alert('1 in Display2 function');
  let handleIsBack = props.params.handleIsBack;
  let termExp = props.params.termExp;
  let searchType = props.params.searchType;
  let searchOffset = props.params.searchOffset;
  let item = props.params.item;
  let items = props.params.items;
  let options = props.params.options;
  // let options = initials.options;
  let initials = props.params.initials;
  let remote = props.params.remote;
  // let addFont = props.params.initials.addFont;
  // let position = options.position;
  
  customFontFamily = initials.customFontFamily;
  fs = initials.fs;//18,24,24
  fsBig = initials.fsBig;//24,34,24
  fsBigger = initials.fsBigger;//30,44,24
  customFontSize = initials.customFontSize;
  fsTag = initials.fsTag;
  fsTag2 = initials.fsTag2;
  // if(initials.refreshCount !== 0) {
  //   displayContentChange = 0;
  //   initials.refreshCount = 0;
  // }
  
  // let [extra, setExtra] = useState({item: item, mainposition: props.params.mainposition, position: props.params.position });
  let [extra, setExtra] = useState({item: item, mainposition: props.params.mainposition, position: props.params.position });
  // alert('position ........................................'+sObj.position);
  // console.log('display sObj');
  // console.log(sObj);
  // options.mainposition = parseInt(sObj.mainposition);
  // options.position = parseInt(sObj.position);
  // options.start = sObj.matches[0]&&sObj.matches[0].matches.length>0?sObj.matches[0].matches[options.position].start:null;
  // options.end = sObj.matches[0]&&sObj.matches[0].matches.length>0?sObj.matches[0].matches[options.position].end:null;
  // chapter = options.chapter;
  // paragraph = options.paragraph;
  // let uri = props.params.uri;
  // alert('options.view: ' + options.view + ' options.chapter: ' + options.chapter + ' options.position: ' + options.position + ' options.from: ' + options.from + ' initials.dataCounter: ' + initials.dataCounter + ' selectText.reason: ' + initials.selectText.reason + ' initials.arr: ' + initials.arr.length + ' initials.options.chapter: ' + initials.options.chapter);

  // convert url query (search) to object
  let sObj = {};
  // let search = props.location.search.slice(1,);
  // search.split('&').forEach((pair) => {
  //   if(pair !== '') {
  //     let splitpair = pair.split('=');
  //     let key = splitpair[0];
  //     sObj[key] = splitpair[1];
  //   }
  // });
  sObj = props.params.global;
  // if(sObj.styledSelections){alert(remote?initials.fresh.styledSelections.map(v=>v.highlighter.backgroundColor).join(', ').toString() + ' $$$$$$$$$$ ' + sObj.styledSelections.map(v=>v.highlighter.backgroundColor).join(', ').toString():initials.fresh.styledSelections.map(v=>v.highlighter).join(', ').toString() + ' $$$$$$$$$$ ' + sObj.styledSelections.map(v=>v.highlighter).join(', ').toString())}else{alert('sObj.styledSelections not set yet')};
  // sObj = props.params.initials;
  if(typeof sObj === 'object' && (sObj.position === undefined || sObj.position === -1)) sObj.position = 0;
  if(typeof sObj === 'object' && (sObj.mainposition === undefined || sObj.position === -1)) sObj.mainposition = 0;
  // if(typeof sObj === 'object' && (sObj.position === undefined || sObj.position === -1)) sObj.position = options.position;
  // if(typeof sObj === 'object' && (sObj.mainposition === undefined || sObj.position === -1)) sObj.mainposition = options.mainposition;
  // alert('sObj.term'+sObj.term);
  // if(sObj.term === undefined) sObj.term = '';
  // alert('sObj.term'+sObj.term);
  // console.log('component');
  // console.log(props.params);
  // console.log(sObj);
  // alert(sObj);
  let criteria = sObj.term + '-' + sObj.id + '-' + sObj.mainposition + '-' + sObj.position;
  // let view = (sObj.term.trim() !== '')?'Matches':'Styled'

  let enableFormatting = props.params.enableFormatting;
  let handleSetGlobal = props.params.handleSetGlobal;
  let handleShowMainAppToolBar = props.params.handleShowMainAppToolBar;
  let handleShowSideDrawer = props.params.handleShowSideDrawer;
  let matchAllResult = props.params.matchAllResult;
  // let getUserSelectedText = props.params.getUserSelectedText;
  let getNodeWithSelection = props.params.getNodeWithSelection;
  let getAllTextBeforeSelection = props.params.getAllTextBeforeSelection;
  let styleSelected = props.params.styleSelected;
  let displayUri = props.params.displayUri;
  let handleSetView = props.params.handleSetView;
  // let handleSetCurrentView = props.params.handleSetCurrentView;
  let appData = props.params.appData;
  let appDataAsync = props.params.appDataAsync;
  // alert('props.params.position again**********************************************'+props.params.position);
  console.log('--------------------Display2: ' + initials.displayContentChange + ' ranges: ' + rangesSelected2.length + ' ' + rangesMatched2.length + ' ' + rangesStyled2.length + ' ' + rangesCommented2.length);
  console.log(initials.RunViewComponents);

  let [page, setPage] = useState('Display2');
  let [mode, setMode] = useState('');
  // let [values, setValues] = useState({content: [], styledSelections: [], commentedSelections: [], textToSpeech: [], highlighters: []});
  // let [values, setValues] = useState(displayContentChange===0&&initials.isBack === false?{content: [], styledSelections: [], commentedSelections: [], textToSpeech: [], highlighters: []}:{content: item, styledSelections: sObj.styledSelections, commentedSelections: sObj.commentedSelections, textToSpeech: sObj.textToSpeech, highlighters: sObj.highlighters});
  // let [values, setValues] = useState(displayContentChange===0 && initials.isBack === false?{content: initials.fresh.content, styledSelections: initials.fresh.styledSelections, commentedSelections: initials.fresh.commentedSelections, textToSpeech: initials.fresh.textToSpeech, highlighters: initials.fresh.highlighters}:{content: item, styledSelections: sObj.styledSelections, commentedSelections: sObj.commentedSelections, textToSpeech: sObj.textToSpeech, highlighters: sObj.highlighters});
  let [content, setContent] = useState(initials.content.toString());//''
  let [contentReduced, setContentReduced] = useState(initials.content.toString());//''
  let [loading , setLoading] = useState(initials.content.toString()===''?true:false);
  // let [loading , setLoading] = useState(true);
  
  let [selectionRangeLeft, setSelectionRangeLeft] = useState([0,0]);
  let [selectionRange, setSelectionRange] = useState([0,0]);
  let [selectionRangeRight, setSelectionRangeRight] = useState([0,0]);
  let [selectionText, setSelectionText] = useState('');
  let [selectionBackgroundColor, setSelectionBackgroundColor] = useState('#f6f6f6');
  // let [selection, setSelection] = useState({start: selectionRange[0], end: selectionRange[1]});
  // let [selectionStart, setSelectionStart] = useState(0);
  // let [selectionEnd, setSelectionEnd] = useState(0);

  // let [rangesMatched, setRangesMatched] = useState(rangesMatched&&rangesMatched[0]?rangesMatched:[]);//useState([{}])
  // let [rangesStyled, setRangesStyled] = useState(rangesStyled&&rangesStyled[0]?rangesStyled:[]);//useState([{}])
  // let [rangesCommented, setRangesCommented] = useState(rangesCommented&&rangesCommented[0]?rangesCommented:[]);//useState([{}])
  // let [rangesSelected, setRangesSelected] = useState(rangesSelected&&rangesSelected[0]?rangesSelected:[]);//useState([{}])
  // let [rangesCombined, setRangesCombined] = useState(rangesCombined&&rangesCombined[0]?rangesCombined:[]);//useState([{}])
  // let [selected, setSelected] = useState([]);
  let [rangesSelected, setRangesSelected] = useState(rangesSelected2);//useState([{}])
  let [rangesMatched, setRangesMatched] = useState(rangesMatched2);//useState([{}])
  let [rangesStyled, setRangesStyled] = useState(rangesStyled2);//useState([{}])
  let [rangesCommented, setRangesCommented] = useState(rangesCommented2);//useState([{}])
  let [scrollViewData, setScrollViewData] = useState(initials.scrollViewData);
  let [flatListData, setFlatListData] = useState(initials.flatListData);

  let [formatting, setFormatting] = useState(true);//false
  let [formatting1, setFormatting1] = useState(true);//false
  let [formatting2, setFormatting2] = useState(true);//false
  let [formattingType, setFormattingType] = useState(true);
  let [formatting1Toggle, setFormatting1Toggle] = useState(['flex', 'none']);
  let [selectionCounter, setSelectionCounter] = useState(0);
  let [customFontSize2, setCustomFontSize2] = useState(initials.customFontSize);//24
  let [currentView, setCurrentView] = useState(options.view);
  let [currentChapter, setCurrentChapter] = useState(options.chapter);
  let [currentPosition, setCurrentPosition] = useState(options.position);
  let [addFont, setAddFont] = useState(initials.addFont);
  let [customFontFamily2, setCustomFontFamily2] = useState(initials.customFontFamily);//Custom-Font

  let [scrollDirection, setScrollDirection] = useState('end');
  let [useScrollView, setUseScrollView] = useState(true);

  // let [fontsLoaded] = useFonts({'Custom-Font': require('../assets/fonts/SometypeMono-Italic-VariableFont_wght.ttf')});
  // let [fontsLoaded] = useFonts({'Custom-Font': require('../assets/fonts/EduTASBeginner-VariableFont_wght.ttf')});
  const [promptVisible, setPromptVisible] = useState(false);
  const [promptText, setPromptText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  let [modalMode, setModalMode] = useState('view');
  // const [modalAction, setModalAction] = useState('add');
  let [characterCheck, setCharacterCheck] = useState(initials.characterCheck);
  let [measured, setMeasured] = useState(initials.measured);
  let [measuredChar, setMeasuredChar] = useState(initials.measuredChar);
  let [measuredLine, setMeasuredLine] = useState(initials.measuredLine);
  let [isContentFlow, setIsContentFlow] = useState(initials.isContentFlow);
  let [isContentPartial, setIsContentPartial] = useState(initials.isContentPartial);
  let [isStyledTags, setIsStyledTags] = useState(initials.isStyledTags);
  let [useLineByLine, setUseLineByLine] = useState(initials.useLineByLine);
  let [reRender, setReRender] = useState(false);
  
  if(options.view.toLowerCase() === 'selected'){
    // alert('in Display2: ' + initials.content);
    // initials.content = '';
    // setContent('');
    // setLoading(true);
  }

  const compareFn = (a, b) => {
    if (a.start < b.start) {
      return -1;
    } else if (a.start > b.start) {
      return 1;
    }
    // a must be equal to b
    return 0;
  }
  const compareFn2 = (a, b) => {
    if (a.id < b.id) {
      return -1;
    } else if (a.id > b.id) {
      return 1;
    }
    // a must be equal to b
    return 0;
  }
  const compareFnIndex = (a, b) => {
    if (a.index < b.index) {
      return -1;
    } else if (a.index > b.index) {
      return 1;
    }
    // a must be equal to b
    return 0;
  }

  const filterBy = (arr, where) => {
    if(Object.keys(where).length === 0){
      return arr.filter(v=>v.title === options.title && v.chapter === options.chapter && v.customFontFamily === customFontFamily && v.customFontSize === customFontSize && v.formatting1 === formatting1);
    }else{
      return arr;
    }
  }

  const unique = (arr, where) => {
    if(Object.keys(where).length === 0){
      let arrNew = [];
      // method 1
      for(let i = arr.length -1; i >= 0; i--){
        if(arrNew.findIndex(v=>v.start === arr[i].start && v.end === arr[i].end) === -1) arrNew.push(arr[i]);
      }
      return arrNew.sort(compareFn);

      // // method 2
      // for(let i = 0; i < arr.length; i++){
      //   if(arrNew.findIndex(v=>v.start === arr[i].start && v.end === arr[i].end) === -1) arrNew.push(arr[i]);
      // }
      // return arrNew;

    }else{
      return arr;
    }
  }

  const initializeSelected = (arg) => {
    //selected
    // selection = {};
    let offset = parseInt(item.chapters.split(',')[options.chapter]);
    
    // method 1
    if(options.view.toLowerCase() !== 'matches'){
      let ranges;
      // ranges = rangesSelected2;//initials.scrollViewData, initials.flatListData
      if(initials.useScrollView){ranges = initials.scrollViewData}else{ranges = initials.flatListData};
      selectedFresh = [];
      for(let k = 0; k < ranges.length; k++){
        selectedFresh.push({start: ranges[k].start + offset, end: ranges[k].end + offset, isGap: null, selected: false});
      }
    }else{
      // use rangesSelected2// not necessary though
      if(options.from&&options.from.toLowerCase().slice(0,7) === 'display'){
        let ranges2;
        if(!initials.useScrollView){//flatList
          if(initials.isContentPartialIncrement){
            ranges2 = [rangesSelected2Refined[0], rangesSelected2Refined[initials.dataCounter]];
          }else{
            ranges2 = [rangesSelected2Refined[0], rangesSelected2Refined[initials.dataCounter]];
          }
        }else{//scrollView
          let partial;
          if(initials.isContentPartialIncrement){
            partial = rangesSelected2Refined.filter(v=>v.start >= rangesDataPartial[0].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
          }else{
            partial = rangesSelected2Refined.filter(v=>v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
            // if(initials.dataCounter === 1){
            //   partial = rangesSelected2Refined.filter(v=>(v.start >= rangesDataPartial[0].start4 && v.start < rangesDataPartial[1].end4) || (v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4));
            // }else{
            //   partial = rangesSelected2Refined.filter(v=>v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
            // }
          }
          ranges2 = partial;
        }

        let ranges;
        ranges = ranges2;//initials.scrollViewData, initials.flatListData, rangesSelected2
        // if(initials.useScrollView){ranges = initials.scrollViewData}else{ranges = initials.flatListData};
        selectedFresh = [];
        for(let k = 0; k < ranges.length; k++){
          selectedFresh.push({start: ranges[k].start + offset, end: ranges[k].end + offset, isGap: null, selected: false});
        }
      }
    }
    
    // // method 2
    // if(options.view.toLowerCase() === 'selected'){
    //   selectedFresh = [];
    //   for(let k = 0; k < rangesSelected2.length; k++){
    //     selectedFresh.push({start: rangesSelected2[k].start + offset, end: rangesSelected2[k].end + offset, isGap: null, selected: false});
    //   }
    // }else{
    //   if(options.view.toLowerCase() === 'matches'){
    //     selectedFresh = [];
    //     for(let k = 0; k < rangesMatched2.length; k++){
    //       selectedFresh.push({start: rangesMatched2[k].start + offset, end: rangesMatched2[k].end + offset, isGap: null, selected: false});
    //     }
    //   }else{
    //     if(options.view.toLowerCase() === 'styled'){
    //       selectedFresh = [];
    //       for(let k = 0; k < rangesStyled2.length; k++){
    //         selectedFresh.push({start: rangesStyled2[k].start + offset, end: rangesStyled2[k].end + offset, isGap: null, selected: false});
    //       }
    //     }else{
    //       if(options.view.toLowerCase() === 'commented'){
    //         selectedFresh = [];
    //         for(let k = 0; k < rangesCommented2.length; k++){
    //           selectedFresh.push({start: rangesCommented2[k].start + offset, end: rangesCommented2[k].end + offset, isGap: null, selected: false});
    //         }
    //       }
    //     }
    //   }
    // }

    // handleSetGlobal({selectedFresh: selectedFresh});
  }//end of initializeSelected function

  const tagCount = (arg) => {//count number of tags upto a spefified position index
    let tag = 0;
    let nonGap = 0;
    let gap = 0;
    if(options.view.toLowerCase() === 'selected'){
      let arr = rangesSelected2;
      if(arr.length > 0){
        for(let i = 0; i < arg.position; i++){
          if(arr[i].type.toLowerCase() === 'tag') tag = tag + 1;
          if(arr[i].type.toLowerCase() === 'nongap') nonGap = nonGap + 1;
          if(arr[i].type.toLowerCase() === 'gap') gap = gap + 1;
        }
      }
    }else{
      if(options.view.toLowerCase() === 'matches'){
        let arr = rangesMatched2;
        if(arr.length > 0){
          for(let i = 0; i < arg.position; i++){
            if(arr[i].type.toLowerCase() === 'tag') tag = tag + 1;
            if(arr[i].type.toLowerCase() === 'nongap') nonGap = nonGap + 1;
            if(arr[i].type.toLowerCase() === 'gap') gap = gap + 1;
          }
        }
      }else{
        if(options.view.toLowerCase() === 'styled'){
          let arr = rangesStyled2;
          if(arr.length > 0){
            for(let i = 0; i < arg.position; i++){
              if(arr[i].type.toLowerCase() === 'tag') tag = tag + 1;
              if(arr[i].type.toLowerCase() === 'nongap') nonGap = nonGap + 1;
              if(arr[i].type.toLowerCase() === 'gap') gap = gap + 1;
            }
          }
        }else{
          if(options.view.toLowerCase() === 'commented'){
            let arr = rangesCommented2;
            if(arr.length > 0){
              for(let i = 0; i < arg.position; i++){
                if(arr[i].type.toLowerCase() === 'tag') tag = tag + 1;
                if(arr[i].type.toLowerCase() === 'nongap') nonGap = nonGap + 1;
                if(arr[i].type.toLowerCase() === 'gap') gap = gap + 1;
              }
            }
          }
        }
      }
    }
    // console.log('------------------tag - nonGap - gap')
    // console.log(tag + ' - ' + nonGap + ' - ' + gap);
    return {tag, nonGap, gap};
  }

  const lineCount = (arg) => {//count number of lines on a screen
    let cum = 0;
    let line = 0;
    let k = AllChars.findLastIndex(v=>v===' ');
    let space = (k !== -1)?space = AllCharsLayout[k].width:space = 6;
    console.log('****************space in lineCount function: ' + space);
    if(options.view.toLowerCase() === 'selected'){
      // let arr = scrollToIndexCordSelected3.filter(v=>v.title.toLowerCase() === item.title.toLowerCase() && v.chapter === options.chapter);
      let arr = filterBy(scrollToIndexCordSelected3, {});
      let arrGuide = filterBy(scrollToIndexCordSelected, {});
      let arrGuide2 = filterBy(AllCharsLayout, {});
      if(arr.length > 0){
        for(let i = arg.actualPositionFirst; i < arg.actualPosition; i++){
          if(arrGuide.length > 0){//initials.measured
            for(let j = 0; j < arr[i].width.length; j++){
              cum = cum + arr[i].width[j];
              if(cum > arrGuide[arrGuide.length-1].width){
                line = line + 1;
                cum = arr[i].width[j] + space;
              }
            }
          }else{
            for(let j = 0; j < arr[i].width.length; j++){
              cum = cum + arr[i].width[j];
              if(cum > arrGuide2[arrGuide2.length-1].windowWidth){
                line = line + 1;
                cum = arr[i].width[j] + space;
              }
            }
          }
        }
      }
    }else{
      if(options.view.toLowerCase() === 'matches'){
        // let arr = scrollToIndexCordMatches3.filter(v=>v.title.toLowerCase() === item.title.toLowerCase() && v.chapter === options.chapter);
        let arr = scrollToIndexCordMatches3;
        let arrGuide = filterBy(scrollToIndexCordMatches, {});
        let arrGuide2 = filterBy(AllCharsLayout, {});
        if(arr.length > 0){
          for(let i = arg.actualPositionFirst; i < arg.actualPosition; i++){
            if(arrGuide.length > 0){//initials.measured
              for(let j = 0; j < arr[i].width.length; j++){
                cum = cum + arr[i].width[j];
                if(cum > arrGuide[arrGuide.length-1].width){
                  line = line + 1;
                  cum = arr[i].width[j] + space;
                }
              }
            }else{
              for(let j = 0; j < arr[i].width.length; j++){
                cum = cum + arr[i].width[j];
                if(cum > arrGuide2[arrGuide2.length-1].windowWidth){
                  line = line + 1;
                  cum = arr[i].width[j] + space;
                }
              }
            }
          }
        }
      }else{
        if(options.view.toLowerCase() === 'styled'){
          // let arr = scrollToIndexCordStyled3.filter(v=>v.title.toLowerCase() === item.title.toLowerCase() && v.chapter === options.chapter);
          let arr = scrollToIndexCordStyled3;
          let arrGuide = filterBy(scrollToIndexCordStyled, {});
          let arrGuide2 = filterBy(AllCharsLayout, {});
          if(arr.length > 0){
            // console.log('-------------' + arg.position + ' - ' + arg.actualPosition + ' - ' + arg.actualPositionFirst + ' - ' + arg.actualPositionLast);
            // console.log(arr);
            // console.log(rangesStyled2);
            for(let i = arg.actualPositionFirst; i < arg.actualPosition; i++){
              if(arrGuide.length > 0){//initials.measured
                for(let j = 0; j < arr[i].width.length; j++){
                  cum = cum + arr[i].width[j];
                  if(cum > arrGuide[arrGuide.length-1].width){
                    line = line + 1;
                    cum = arr[i].width[j] + space;
                  }
                }
              }else{
                for(let j = 0; j < arr[i].width.length; j++){
                  cum = cum + arr[i].width[j];
                  if(cum > arrGuide2[arrGuide2.length-1].windowWidth){
                    line = line + 1;
                    cum = arr[i].width[j] + space;
                  }
                }
              }
            }
          }
        }else{
          if(options.view.toLowerCase() === 'commented'){
            // let arr = scrollToIndexCordCommented3.filter(v=>v.title.toLowerCase() === item.title.toLowerCase() && v.chapter === options.chapter);
            let arr = scrollToIndexCordCommented3;
            let arrGuide = filterBy(scrollToIndexCordCommented, {});
            let arrGuide2 = filterBy(AllCharsLayout, {});
            if(arr.length > 0){
              for(let i = arg.actualPositionFirst; i < arg.actualPosition; i++){
                if(arrGuide.length > 0){//initials.measured
                  for(let j = 0; j < arr[i].width.length; j++){
                    cum = cum + arr[i].width[j];
                    if(cum > arrGuide[arrGuide.length-1].width){
                      line = line + 1;
                      cum = arr[i].width[j] + space;
                    }
                  }
                }else{
                  for(let j = 0; j < arr[i].width.length; j++){
                    cum = cum + arr[i].width[j];
                    if(cum > arrGuide2[arrGuide2.length-1].windowWidth){
                      line = line + 1;
                      cum = arr[i].width[j] + space;
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    return line;
  }

  const checkMeasurement = (arg) => {
    if(arg.reason.toLowerCase() === 'charactercheck'){
      let arr2 = filterBy(AllCharsLayout, {});
      if(arr2.length > 0){
        if(arr2.filter(v=>v.width !== 0).length > 0){
          // setCharacterCheck(false);
          initials.characterCheck = false; if(arg.trig && arg.trig.toLowerCase() !== 'display') setCharacterCheck(initials.characterCheck);
          // sObj.displayContentChange = sObj.displayContentChange + 1;
          // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'checkMeasurement'});
        }else{
          // setCharacterCheck(true);
          initials.characterCheck = true; if(arg.trig && arg.trig.toLowerCase() !== 'display') setCharacterCheck(initials.characterCheck);
        }
      }else{
        // setCharacterCheck(true);
        initials.characterCheck = true; if(arg.trig && arg.trig.toLowerCase() !== 'display') setCharacterCheck(initials.characterCheck);
      }
    }else{
      if(arg.reason.toLowerCase() === 'measuredchar'){
        if(options.view.toLowerCase() === 'selected'){
          let arr = filterBy(scrollToIndexCordSelected3, {});
          let arr2 = filterBy(AllCharsLayout, {});
          if(arr.length > 0 && arr.filter(v=>v.width !== 0).length > 0){
            //scrollToIndexCordSelected3 computed
            initials.measuredChar = true;
          }else{
            //scrollToIndexCordSelected3 was not computed
            for(let i = 0; i < rangesSelected2.length; i++){
              let sentence = initials.content.toString().slice(rangesSelected2[i].start,rangesSelected2[i].end);
              let words = sentence.split(' ');
              let wordsWidth = [];
              for(let w = 0; w < words.length; w++){
                let chars = Array.from(words[w]);
                let widthSum = 0;
                for(let j = 0; j < chars.length; j++){
                  let k = arr2.findLastIndex(v=>v.char===chars[j]);
                  if(k !== -1){
                    widthSum = widthSum + arr2[k].width;
                  }else{
                    widthSum = widthSum + 6;
                  }
                }
                wordsWidth.push(widthSum);
              }
              scrollToIndexCordSelected3.push({index: i, start: rangesSelected2[i].start, end: rangesSelected2[i].end, x: null, y: null, width: wordsWidth, height: null, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
            }
            initials.measuredChar = true;
          }
        }else{
          if(options.view.toLowerCase() === 'matches'){
            let arr = filterBy(scrollToIndexCordMatches3, {});
            let arr2 = filterBy(AllCharsLayout, {});
            if(arr.length > 0 && arr.filter(v=>v.width !== 0).length > 0){
              //scrollToIndexCordMatches3 computed
              initials.measuredChar = true;
            }else{
              //scrollToIndexCordMatches3 was not computed
              for(let i = 0; i < rangesMatched2.length; i++){
                let sentence = initials.content.toString().slice(rangesMatched2[i].start,rangesMatched2[i].end);
                let words = sentence.split(' ');
                let wordsWidth = [];
                for(let w = 0; w < words.length; w++){
                  let chars = Array.from(words[w]);
                  let widthSum = 0;
                  for(let j = 0; j < chars.length; j++){
                    let k = arr2.findLastIndex(v=>v.char===chars[j]);
                    if(k !== -1){
                      widthSum = widthSum + arr2[k].width;
                    }else{
                      widthSum = widthSum + 6;
                    }
                  }
                  wordsWidth.push(widthSum);
                }
                scrollToIndexCordMatches3.push({index: i, start: rangesMatched2[i].start, end: rangesMatched2[i].end, x: null, y: null, width: wordsWidth, height: null, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
              }
              initials.measuredChar = true;
            }
          }else{
            if(options.view.toLowerCase() === 'styled'){
              let arr = filterBy(scrollToIndexCordStyled3, {});
              let arr2 = filterBy(AllCharsLayout, {});
              if(arr.length > 0 && arr.filter(v=>v.width !== 0).length > 0){
                //scrollToIndexCordStyled3 computed
                initials.measuredChar = true;
              }else{
                //scrollToIndexCordStyled3 was not computed
                for(let i = 0; i < rangesStyled2.length; i++){
                  let sentence = initials.content.toString().slice(rangesStyled2[i].start,rangesStyled2[i].end);
                  let words = sentence.split(' ');
                  let wordsWidth = [];
                  for(let w = 0; w < words.length; w++){
                    let chars = Array.from(words[w]);
                    let widthSum = 0;
                    for(let j = 0; j < chars.length; j++){
                      let k = arr2.findLastIndex(v=>v.char===chars[j]);
                      if(k !== -1){
                        widthSum = widthSum + arr2[k].width;
                      }else{
                        console.log('****************other characters in checkMeasured function: ' + chars[j]);
                        widthSum = widthSum + 6;
                      }
                    }
                    wordsWidth.push(widthSum);
                  }
                  scrollToIndexCordStyled3.push({index: i, start: rangesStyled2[i].start, end: rangesStyled2[i].end, x: null, y: null, width: wordsWidth, height: null, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
                }
                initials.measuredChar = true;
              }
            }else{
              if(options.view.toLowerCase() === 'commented'){
                let arr = filterBy(scrollToIndexCordCommented3, {});
                let arr2 = filterBy(AllCharsLayout, {});
                if(arr.length > 0 && arr.filter(v=>v.width !== 0).length > 0){
                  //scrollToIndexCordCommented3 computed
                  initials.measuredChar = true;
                }else{
                  //scrollToIndexCordCommented3 was not computed
                  for(let i = 0; i < rangesCommented2.length; i++){
                    let sentence = initials.content.toString().slice(rangesCommented2[i].start,rangesCommented2[i].end);
                    let words = sentence.split(' ');
                    let wordsWidth = [];
                    for(let w = 0; w < words.length; w++){
                      let chars = Array.from(words[w]);
                      let widthSum = 0;
                      for(let j = 0; j < chars.length; j++){
                        let k = arr2.findLastIndex(v=>v.char===chars[j]);
                        if(k !== -1){
                          widthSum = widthSum + arr2[k].width;
                        }else{
                          widthSum = widthSum + 6;
                        }
                      }
                      wordsWidth.push(widthSum);
                    }
                    scrollToIndexCordCommented3.push({index: i, start: rangesCommented2[i].start, end: rangesCommented2[i].end, x: null, y: null, width: wordsWidth, height: null, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
                  }
                  initials.measuredChar = true;
                }
              }
            }
          }
        }

      }else{//measuredLine or measured
        if(initials.isContentFlow){
          if(options.view.toLowerCase() === 'selected'){
            let arr = filterBy(scrollToIndexCordSelected2, {});
            if(arr.length > 0){
              if(arr.filter(v=>v.y !== 0).length > 0){
                initials.measuredLine = true; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                // if(sObj.displayContentChange === 0) sObj.displayContentChange = sObj.displayContentChange + 1;
              }else{
                initials.measuredLine = false; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
              }
            }else{
              initials.measuredLine = false;
              if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
            }
          }else{
            if(options.view.toLowerCase() === 'matches'){
              let arr = filterBy(scrollToIndexCordMatches2, {});
              if(arr.length > 0){
                if(arr.filter(v=>v.y !== 0).length > 0){
                  initials.measuredLine = true; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                  // if(sObj.displayContentChange === 0) sObj.displayContentChange = sObj.displayContentChange + 1;
                }else{
                  initials.measuredLine = false; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                }
              }else{
                initials.measuredLine = false; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
              }
            }else{
              if(options.view.toLowerCase() === 'styled'){
                let arr = filterBy(scrollToIndexCordStyled2, {});
                if(arr.length > 0){
                  // console.log(options);
                  // console.log(item);
                  // console.log(rangesStyled2);
                  // console.log(scrollToIndexCordStyled2);
                  if(arr.filter(v=>v.y !== 0).length > 0){
                    initials.measuredLine = true; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                    // if(sObj.displayContentChange === 0) sObj.displayContentChange = sObj.displayContentChange + 1;
                  }else{
                    initials.measuredLine = false; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                  }
                }else{
                  initials.measuredLine = false; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                }
              }else{
                if(options.view.toLowerCase() === 'commented'){
                  let arr = filterBy(scrollToIndexCordCommented2, {});
                  if(arr.length > 0){
                    if(arr.filter(v=>v.y !== 0).length > 0){
                      initials.measuredLine = true; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                      // if(sObj.displayContentChange === 0) sObj.displayContentChange = sObj.displayContentChange + 1;
                    }else{
                      initials.measuredLine = false; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                    }
                  }else{
                    initials.measuredLine = false; if(arg.reason.toLowerCase() !== 'display') setMeasuredLine(initials.measuredLine);
                  }
                }
              }
            }
          }
        }else{//measured
          if(options.view.toLowerCase() === 'selected'){
            let arr = filterBy(scrollToIndexCordSelected, {});
            if(arr.length > 0){
              if(arr.filter(v=>v.y !== 0).length > 0){
                // initials.measured = true; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                // if(sObj.displayContentChange === 0) sObj.displayContentChange = sObj.displayContentChange + 1;
              }else{
                initials.measured = false; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
              }
            }else{
              initials.measured = false; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
            }
          }else{
            if(options.view.toLowerCase() === 'matches'){
              let arr = filterBy(scrollToIndexCordMatches, {});
              if(arr.length > 0){
                if(arr.filter(v=>v.y !== 0).length > 0){
                  initials.measured = true; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                  // if(sObj.displayContentChange === 0) sObj.displayContentChange = sObj.displayContentChange + 1;
                }else{
                  initials.measured = false; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                }
              }else{
                initials.measured = false; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
              }
            }else{
              if(options.view.toLowerCase() === 'styled'){
                let arr = filterBy(scrollToIndexCordStyled, {});
                if(arr.length > 0){
                  // console.log(options);
                  // console.log(item);
                  // console.log(rangesStyled2);
                  // console.log(scrollToIndexCordStyled);
                  if(arr.filter(v=>v.y !== 0).length > 0){
                    initials.measured = true; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                    // if(sObj.displayContentChange === 0) sObj.displayContentChange = sObj.displayContentChange + 1;
                  }else{
                    initials.measured = false; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                  }
                }else{
                  initials.measured = false; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                }
              }else{
                if(options.view.toLowerCase() === 'commented'){
                  let arr = filterBy(scrollToIndexCordCommented, {});
                  if(arr.length > 0){
                    if(arr.filter(v=>v.y !== 0).length > 0){
                      initials.measured = true; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                      // if(sObj.displayContentChange === 0) sObj.displayContentChange = sObj.displayContentChange + 1;
                    }else{
                      initials.measured = false; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                    }
                  }else{
                    initials.measured = false; if(arg.reason.toLowerCase() !== 'display') setMeasured(initials.measured);
                  }
                }
              }
            }
          }
        }
        
      }
    }
  }//end of checkMeasurement function

  const handleSettings = (checked, option) => {
    if(option === 'isContentFlow'){
      initials.isContentFlow = checked;
      setIsContentFlow(initials.isContentFlow);
      // initials.measuredChar = false; //setMeasuredChar(initials.measuredChar);
      // initials.measured = false; //setMeasured(initials.measured);
      // initials.measuredLine = false; //setMeasuredLine(initials.measuredLine);
    }else{
      if(option === 'isContentPartial'){
        initials.dataCounter = 1;
        initials.isContentPartial = checked;
        setIsContentPartial(initials.isContentPartial);
        // sObj.displayContentChange = sObj.displayContentChange + 1;
        selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSettings'});
      }else{
        if(option === 'isStyledTags'){
          // for(let k = 0; k < sObj.styledSelections.length; k++){
          //   if(sObj.styledSelections[k].shift) delete sObj.styledSelections[k].shift;
          // }
          // for(let k = 0; k < sObj.commentedSelections.length; k++){
          //   if(sObj.commentedSelections[k].shift) delete sObj.commentedSelections[k].shift;
          // }
          // for(let k = 0; k < sObj.textToSpeech.length; k++){
          //   if(sObj.textToSpeech[k].shift) delete sObj.textToSpeech[k].shift;
          // }
  
          fetchStyledSelections({reason: '', what: ''});
          fetchCommentedSelections({reason: '', what: ''});
          fetchTextToSpeech({reason: '', what: ''});
  
          initials.isStyledTags = checked;
          setIsStyledTags(initials.isStyledTags);
          // sObj.displayContentChange = sObj.displayContentChange + 1;
          // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSettings'});
        }else{
          if(option === 'useLineByLine'){
            initials.useLineByLine = checked;
            setUseLineByLine(initials.useLineByLine);
            sObj.displayContentChange = sObj.displayContentChange + 1;
            selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSettings'});
          }else{
            if(option === 'useScrollView'){
              initials.useScrollView = checked;
              setUseScrollView(initials.useScrollView);
              // sObj.displayContentChange = sObj.displayContentChange + 1;
              selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSettings'});
            }
          }
        }
      }
    }
  }
  
  // initials.selectedMeasuredCounter = 0;
  // initials.matchesMeasuredCounter = 0;
  // initials.styledMeasuredCounter = 0;
  // initials.commentedMeasuredCounter = 0;

  // checkMeasurement({reason: 'characterCheck', trig: 'display'});
  // if(isContentFlow){checkMeasurement({reason: 'display'})}else{initials.measured = false; initials.measuredLine = false;};
  // checkMeasurement({reason: 'display'});
  // checkMeasurement({reason: 'measuredChar'});
  // sObj.displayContentChange = sObj.displayContentChange + 1;
  // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: ''});
  
  let setShowSelected = (v, shouldReturn) => {
    showSelected = v;
    if(shouldReturn) return null;
  }

  // let ref = useRef();
  // let ref = useAnimatedRef();

  // if(options.view.toLowerCase() === 'selected'){
  //   ref = refSelected;
  // }else{
  //   if(options.view.toLowerCase() === 'matches'){
  //     ref = refMatches;
  //   }else{
  //     if(options.view.toLowerCase() === 'styled'){
  //       ref = refStyled;
  //     }else{
  //       ref = refCommented;
  //     }
  //   }
  // }

  // let animatedRef = useRef();
  let animatedRef = useAnimatedRef();
  // useDerivedValue(() => {
  //   const measured = measure(animatedRef);
  //   if (measured !== null) {
  //     const { x, y, width, height, pageX, pageY } = measured;
  //     console.log({ x, y, width, height, pageX, pageY });
  //   } else {
  //     console.warn('measure: could not measure view');
  //   }
  //   return measured;
  // });

  const addRef = (e, index, start, end, options, view, currentView) => {
    let x, y, width, height;
    let refSub = React.createRef();
    // let refSub = animatedRef;
    refSub.current = e;

    // textContainerRefHandle = findNodeHandle(refSub.current);

    // if(y >= 0 && height >= 0){}
    if(view.toLowerCase() === 'selected'){
      if(e !== null){
        // refSub.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
        refSub.current.measureLayout(refSub.current,
          (left, top, w, h)=>{//success
            x = left; y = top; width = w; height = h;
            refSelected.push({index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e, ref: refSub});
          },
          ()=>{//fail
            // x = 0; y = 0; width = 0; height = 0;
            refSelected.push({index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e, ref: refSub});
          }
        );
      }
    }else{
      if(view.toLowerCase() === 'matches'){
        if(e !== null){
          // refSub.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
          refSub.current.measureLayout(refSub.current,
            (left, top, w, h)=>{
              x = left; y = top; width = w; height = h;
              refMatches.push({index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e, ref: refSub});
            },
            ()=>{
              // x = 0; y = 0; width = 0; height = 0;
              refMatches.push({index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e, ref: refSub});
            }
          );
          // if(refMatches[0]) textContainerRefHandle2 = findNodeHandle(refMatches[0].ref.current);
        }
      }else{
        if(view.toLowerCase() === 'styled'){
          if(e !== null){
            // refSub.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
            refSub.current.measureLayout(refSub.current,
              (left, top, w, h)=>{
                x = left; y = top; width = w; height = h;
                refStyled.push({index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e, ref: refSub});
              },
              ()=>{
                // x = 0; y = 0; width = 0; height = 0;
                refStyled.push({index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e, ref: refSub});
              }
            );
          }
        }else{
          if(view.toLowerCase() === 'commented'){
            if(e !== null){
              // refSub.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
              refSub.current.measureLayout(refSub.current,
                (left, top, w, h)=>{
                  x = left; y = top; width = w; height = h;
                  refCommented.push({index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e, ref: refSub});
                },
                ()=>{
                  // x = 0; y = 0; width = 0; height = 0;
                  refCommented.push({index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e, ref: refSub});
                }
              );
            }
          }
        }
      }
    }
    // console.log(refSub);
    return refSub;
  }

  // console.log(sObj)
  // console.log(values)
  // console.log(content);
  // console.log(criteria)
  let referenceDisplay = (element) => {
    // element.innerText="gogovie";
    // console.log(element);
    refDisplay = element;
  };
  let referenceDisplay2 = (element) => {
    // element.innerText="gogovie";
    // console.log(element);
    refDisplay2 = element;
  };
  let referenceDisplayParent = (element) => {
    // element.innerText="gogovie";
    // console.log(element);
    refDisplayParent = element;
    // ref = element;
    // refDisplayParent = React.createRef();
  };
  let referenceDisplayParent2 = (element) => {
    // element.innerText="gogovie";
    // console.log(element);
    refDisplayParent2 = element;
    // ref2 = element;
    // refDisplayParent = React.createRef();
  };
  let referenceRangesMatched = (element) => {
    // element.innerText="gogovie";
    // console.log(element);
    refRangesMatched.push(element);
  };

  const panResponder = React.useRef(
    PanResponder.create({
      // Ask to be the responder:
      onStartShouldSetPanResponder: (evt, gestureState) => false,
      onStartShouldSetPanResponderCapture: (evt, gestureState) =>
        false,
      onMoveShouldSetPanResponder: (evt, gestureState) => true,
      onMoveShouldSetPanResponderCapture: (evt, gestureState) =>
        true,

      onPanResponderGrant: (evt, gestureState) => {
        // The gesture has started. Show visual feedback so the user knows
        // what is happening!
        // gestureState.d{x,y} will be set to zero now
      },
      onPanResponderMove: (evt, gestureState) => {
        // The most recent move distance is gestureState.move{X,Y}
        // The accumulated gesture distance since becoming responder is
        // gestureState.d{x,y}
      },
      onPanResponderTerminationRequest: (evt, gestureState) =>
        true,
      onPanResponderRelease: (evt, gestureState) => {
        // The user has released all touches while this view is the
        // responder. This typically means a gesture has succeeded
      },
      onPanResponderTerminate: (evt, gestureState) => {
        // Another component has become the responder, so this gesture
        // should be cancelled
      },
      onShouldBlockNativeResponder: (evt, gestureState) => {
        // Returns whether this component should block native components from becoming the JS
        // responder. Returns true by default. Is currently only supported on android.
        return true;
      },
    }),
  ).current;

  const formatTag = (chapter, chapterParagraphs, chapterParagraphsTagLengths, chapterParagraphsNumbers, content, others) => {
    // console.log(item.chapters.split(",")[chapter]); console.log(chapterParagraphs);
    // console.log(content.toString());
    // console.log(chapterParagraphs);
    // console.log(chapterParagraphsNumbers);
    // console.log(chapterParagraphsTagLengths);
    // console.log(item.paragraphstaglengths);
    let start = 0;
    let tagLength = 4;
    let tags = [];
    for(let i=0;i<chapterParagraphs.length;i++){
      start = parseInt(chapterParagraphs[i]) - parseInt(item.chapters.split(",")[chapter]);
      tagLength = parseInt(chapterParagraphsTagLengths[i]);
      // console.log(content.toString().slice(start, start + tagLength));
      tags.push({start: start, end: start + tagLength, number: chapterParagraphsNumbers[i]});
    }
    return tags;
  }

  const handleSelection = (selectionVal, selectedVal, others) => {
    selection = selectionVal;
    // selected = selectedVal;

    // if(!formatting1){
    // //selected
    // selection = {};
    // let offset = parseInt(item.chapters.split(',')[options.chapter]);
    // if(options.view.toLowerCase() === 'selected'){
    //   selected = [];
    //   for(let k = 0; k < rangesSelected2.length; k++){
    //     selected.push({start: rangesSelected2[k].start, end: rangesSelected2[k].end, isGap: rangesSelected2[k].isGap, selected: false});
    //   }
    // }else{
    //   if(options.view.toLowerCase() === 'matches'){
    //     selected = [];
    //     for(let k = 0; k < rangesMatched2.length; k++){
    //       selected.push({start: rangesMatched2[k].start + offset, end: rangesMatched2[k].end + offset, isGap: '', selected: false});
    //     }
    //   }else{
    //     if(options.view.toLowerCase() === 'styled'){
    //       selected = [];
    //       for(let k = 0; k < rangesStyled2.length; k++){
    //         selected.push({start: rangesStyled2[k].start + offset, end: rangesStyled2[k].end + offset, isGap: '', selected: false});
    //       }
    //     }else{
    //       if(options.view.toLowerCase() === 'commented'){
    //         selected = [];
    //         for(let k = 0; k < rangesCommented2.length; k++){
    //           selected.push({start: rangesCommented2[k].start + offset, end: rangesCommented2[k].end + offset, isGap: '', selected: false});
    //         }
    //       }
    //     }
    //   }
    // }
    // }
    // handleSetGlobal({selected: selected});
  }

  // const handleSetModalOpen = (shouldOpen, action) => {
  //   setModalOpen(shouldOpen);
  //   // if(view !== '') {//for switching between views or pages which was time consuming
  //   //for switching between views or pages which was time consuming
    
  //   // handleStop({reason: '', what: 'ontextlayout', type: 'stop'});
    
  //   if(action === 'single-matches' || action === 'double-matches') {
  //     if(options.view.toLowerCase() !== 'matches'){
  //       let v = 'Matches';
  //       handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
  //       displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');
        
  //       // initials.selectionCounter = -1;
  //       options.view = 'Matches';
  //       setCurrentView('Matches');

  //       // sObj.displayContentChange = sObj.displayContentChange + 1;
  //       // doScroll(1000, {reason: '', from: ''});
  //     }
  //   }else{
  //     if(action === 'double-styled') {
  //       let v = 'Styled';
  //       handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
  //       displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');
        
  //       // initials.selectionCounter = initials.selectionCounter + 1;
  //       options.view = 'Styled';
  //       setCurrentView('Styled');

  //       // sObj.displayContentChange = sObj.displayContentChange + 1;
  //       // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'modalOpen'});
  //       // doScroll(1000, {reason: '', from: ''});
  //     }else{
  //       if(action === 'double-commented') {
  //         let v = 'Commented';
  //         handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
  //         displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');
          
  //         // initials.selectionCounter = initials.selectionCounter + 1;
  //         options.view = 'Commented';
  //         setCurrentView('Commented');

  //         // sObj.displayContentChange = sObj.displayContentChange + 1;
  //         // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'modalOpen'});
  //         // doScroll(1000, {reason: '', from: ''});
  //       }else{
  //         if(options.view.toLowerCase() === 'matches'){
  //           if(action === 'single-styled') {
  //             let v = 'Styled';
  //             handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
  //             displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');
              
  //             // initials.selectionCounter = -1;
  //             options.view = 'Styled';
  //             setCurrentView('Styled');

  //             // sObj.displayContentChange = sObj.displayContentChange + 1;
  //             // doScroll(1000, {reason: '', from: ''});//may not need it
  //           }else{
  //             if(action === 'single-commented') {
  //               let v = 'Commented';
  //               handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
  //               displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');
                
  //               // initials.selectionCounter = -1;
  //               options.view = 'Commented';
  //               setCurrentView('Commented');

  //               // sObj.displayContentChange = sObj.displayContentChange + 1;
  //               // doScroll(1000, {reason: '', from: ''});//may not need it
  //             }
  //           }
  //         }
  //       }
  //     }
  //   }
  // }

  const handleSetModalOpen = (shouldOpen, action) => {
    setModalOpen(shouldOpen);
    // if(view !== '') {//for switching between views or pages which was time consuming
    //for switching between views or pages which was time consuming
    
    if(action === 'single-matches' || action === 'double-matches') {
      if(options.view.toLowerCase() !== 'matches'){
        
        // initials.selectionCounter = -1;
        options.view = 'Matches';
        setCurrentView('Matches');
        
        // let v = 'Matches';
        // // handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
        // displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');
        
        // sObj.displayContentChange = sObj.displayContentChange + 1;
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSetModalOpen'});
        // doScroll(1000, {reason: 'handleSetModalOpen', from: ''});
      }
    }else{
      if(action === 'double-styled') {
        
        // initials.selectionCounter = initials.selectionCounter + 1;
        options.view = 'Styled';
        setCurrentView('Styled');

        // let v = 'Styled';
        // // handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
        // displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');

        // sObj.displayContentChange = sObj.displayContentChange + 1;
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSetModalOpen'});
        // doScroll(1000, {reason: 'handleSetModalOpen', from: ''});
      }else{
        if(action === 'double-commented') {
          
          // initials.selectionCounter = initials.selectionCounter + 1;
          options.view = 'Commented';
          setCurrentView('Commented');

          // let v = 'Commented';
          // // handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
          // displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');

          // sObj.displayContentChange = sObj.displayContentChange + 1;
          // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSetModalOpen'});
          // doScroll(1000, {reason: 'handleSetModalOpen', from: ''});
        }else{
          if(options.view.toLowerCase() === 'matches'){
            if(action === 'single-styled') {
              
              // initials.selectionCounter = -1;
              options.view = 'Styled';
              setCurrentView('Styled');

              // let v = 'Styled';
              // // handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
              // displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');

              // sObj.displayContentChange = sObj.displayContentChange + 1;
              // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSetModalOpen'});
              // doScroll(1000, {reason: 'handleSetModalOpen', from: ''});//may not need it
            }else{
              if(action === 'single-commented') {
                
                // initials.selectionCounter = -1;
                options.view = 'Commented';
                setCurrentView('Commented');

                // let v = 'Commented';
                // // handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
                // displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');

                // sObj.displayContentChange = sObj.displayContentChange + 1;
                // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSetModalOpen'});
                // doScroll(1000, {reason: 'handleSetModalOpen', from: ''});//may not need it
              }
            }
          }
        }
      }
    }
  }

  const handleCustomFontFamily = (val) => {
    initials.selectionCounter = 0;
    let ff;
    if(val === ''){
      ff = initials.customFontFamilies[(initials.customFontFamilies.findIndex(family => family === initials.customFontFamily) + 1) % initials.customFontFamilies.length];
      initials.customFontFamily = ff;
      setCustomFontFamily2(ff);
    }else{
      initials.customFontFamily = val;
      setCustomFontFamily2(val);
    }
    
    // alert(ff);
    // console.log(initials.fontsLoaded);
    // console.log(customFontFamily);
    // console.log(customFontFamily2);
    // setAddFont(add);
  }
  const handleCustomFontSize = (val) => {
    initials.selectionCounter = 0;
    if(val === ''){
      if(initials.customFontSize === 24){
        initials.fs = 22;//18
        initials.fsBig = 22;//24
        initials.fsBigger = 22;//30
        initials.customFontSize = 22;
        setCustomFontSize2(22);//18
      }else{
        if(initials.customFontSize === 22){
          initials.fs = 20;//18
          initials.fsBig = 20;//24
          initials.fsBigger = 20;//30
          initials.customFontSize = 20;
          setCustomFontSize2(20);//18
        }else{
          initials.fs = 24;//24
          initials.fsBig = 24;//34
          initials.fsBigger = 24;//44
          initials.customFontSize = 24;
          setCustomFontSize2(24);//24
        }
      }
    }else{
        initials.fs = parseInt(val);//20//22//24
        initials.fsBig = parseInt(val);
        initials.fsBigger = parseInt(val);
        initials.customFontSize = parseInt(val);
        setCustomFontSize2(parseInt(val));
    }
  }

  const handleFormatting1Toggle = () => {
    if(formatting1Toggle[0] === 'flex'){
      setFormatting1Toggle(['none', 'flex']);
    }else{
      setFormatting1Toggle(['flex', 'none']);
    }
  }

  const getChapterOrParagraph = (id, chapters, chapter, paragraphs, paragraph, num) => {
    let position = -1;
    let start = 0;
    let end = 0;
    let offset = 0;
    chapters = chapters && chapters.split(',');//convert string to array
    paragraphs = paragraphs && paragraphs.split(',');//convert string to array

    // console.log('getChapterOrParagraph');
    // console.log(chapter);
    // console.log(chapters);
    // console.log(paragraph);
    // console.log(paragraphs);
    // console.log(chapter && chapter !== -1 && chapters);
    // if(chapter && chapter !== -1 && chapters) {
    if(chapter !== -1) {
      // if(paragraph && paragraph !== -1 && paragraphs) {
      if(paragraph !== -1) {
        // console.log('paragraphs');
        // console.log(paragraphs);
        //paragraph
        for(let i = 0; i < paragraphs.length-1; i++){
          // if(parseInt(paragraphs[i+1]) > num && parseInt(paragraphs[i]) <= num) {
          if(parseInt(paragraphs[i+1]) > (num + parseInt(paragraphs[paragraph])) && parseInt(paragraphs[i]) <= (num + parseInt(paragraphs[paragraph]))) {
            position = i;
            start = parseInt(paragraphs[i]);
            end = parseInt(paragraphs[i+1]);
          };
        };
        if(start !== -1) offset = start;
      }else{
        // console.log('chapters');
        // console.log(chapters);
        //chapter
        for(let i = 0; i < chapters.length-1; i++){
          // if(chapters[index+1] && index+1 < chapters.length && parseInt(chapters[index+1]) > num && parseInt(chapters[index]) < num) {
          // if(parseInt(chapters[i+1]) > num && parseInt(chapters[i]) <= num) {
          // console.log('-----------------------');
          // console.log(parseInt(chapters[i+1]));
          // console.log(num);
          // console.log(parseInt(chapters[chapter]));
          // console.log(parseInt(chapters[i]));

          if(parseInt(chapters[i+1]) > (num + parseInt(chapters[chapter])) && parseInt(chapters[i]) <= (num + parseInt(chapters[chapter]))) {
            position = i;
            start = parseInt(chapters[i]);
            end = parseInt(chapters[i+1]);
            // console.log('getChapterOrParagraph********');
            // console.log(start);
          };
        };
        if(start !== -1) offset = start;
      }
    }else{
      // console.log('not found');
      // console.log(chapter);
    }
    // console.log('getChapterOrParagraph++++++++++++++++++++++++++');
    // console.log(offset);
    return {position: position, start: start, end: end, offset: offset};

    // if(position !== -1) {
    //   if(chapters[position + 1]){
    //     end = parseInt(chapters[position + 1]);
    //   }else{
    //     details = details.slice(parseInt(chapters[options.chapter]), );
    //   }
    // }
  }

  const getUserSelectedText = () => {
    let txt = getUserSelectedTextLeft();
    let offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, txt.length).offset;
    // let offset = 0;
    // console.log(selection);
    // console.log(selectionRange);
    // console.log(content.toString().slice(0, 17));
    // console.log(content.toString().slice(selection.start, selection.end));
    // console.log(content.toString().slice(selectionRange[0], selectionRange[1]));
    // console.log('david');
    return initials.content.toString().slice(selectionRange[0], selectionRange[1]);
  }
  const getUserSelectedRange = () => {
    return selectionRange;  
  }
  const getUserSelectedTextLeft = () => {
    // let txt = getUserSelectedTextLeft();
    // let offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, txt.length).offset;
    let offset = 0;
    return initials.content.toString().slice(selectionRangeLeft[0]-offset, selectionRangeLeft[1]-offset);
  }
  const getUserSelectedTextRight = () => {
    let txt = getUserSelectedTextLeft();
    let offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, txt.length).offset;
    offset = 0;
    return initials.content.toString().slice(selectionRangeRight[0]-offset, selectionRangeRight[1]-offset);
  }
  const getUserSelectedRangeLeft = () => {
    return selectionRangeLeft;  
  }
  const getUserSelectedRangeRight = () => {
    return selectionRangeRight;  
  }

  //...code from previously known CustomizedDialogs
  const handleClickOpen = () => {
    // setModalOpen(true);
  };
  const handleClose = () => {
    // setModalOpen(false);
  };

  // console.log('function');
  // console.log(scrollToIndexCordMain2);

  // if(obj && obj.length > 0){
  //   let matchObj2;
  //   if(obj){
  //     // if(sObj && sObj.position && sObj.position !== undefined){
  //     //   matchObj2 = obj[sObj.position];
  //     // }else{
  //     //   matchObj2 = obj[0];//use first if position has not been provided
  //     // }
  //     matchObj2 = obj[position];
  //     // let charactersPerLine = Math.floor(scrollToIndexCord.windowWidth / scrollToIndexCord.width);
  //     // let linesPerContent = Math.floor(details.toString().length / charactersPerLine);
  //     // let scrollToIndex = Math.floor(matchObj2.start / charactersPerLine / linesPerContent * scrollToIndexCord.windowHeight);
  //     // let scrollToIndex = Math.floor(matchObj2.start / details.toString().length * scrollToIndexCord.windowHeight);
  //     scrollToIndexCordMain.length>0?scrollToIndex = Math.floor(matchObj2.start / details.toString().length * scrollToIndexCordMain.height):scrollToIndex = 590;
  //     // console.log(position);
  //     // console.log(obj);
  //     // console.log(details.toString().length);
  //     // console.log(scrollToIndexCordMain);
  //     scrollToIndexCordMain2.length>0?scrollToIndex = scrollToIndexCordMain2[position].y:scrollToIndex = 590;
  //     // setScrollToIndexCord({x: 0, y: matchObj2.start, width: 0, height: 0});
  //     // flatlistRef.current.scrollToIndex({ animated: true, index: index });
  //     // setTimeout(() => ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: true})(), 500);
      
  //   }
  // }

  const handleMatches = (match) => {
    console.log('match handled');
    // console.log(match);
  }


  //CRUD operations
  const removeStyledSelection = (id) => {
    // sObj.displayContentChange = sObj.displayContentChange + 1;//to make it scroll
    // sObj.displayContentChange = 0;//to make it not scroll
    // initials.isBack = false;//to make it not scroll
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/styledselections/` + id,'DELETE','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      // styledSelectionsGlobal2 = [];
      const newStyledSelections = sObj.styledSelections.filter(styledSelection => styledSelection.id.toString() != id.toString());
      handleSetGlobal({ styledSelections: newStyledSelections });
      selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'remove', what: 'styledselections'});
      // initials.styledSelectionsGlobal = initials.styledSelectionsGlobal.filter(styledSelection => styledSelection.id.toString() != id.toString());//requires to re-render
      fetchStyledSelectionsAsync({reason: 'remove', what: 'styledselections'})
      .then(d=>{

        // selection = {};
        // selected = [];
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'remove', what: 'styledselections'});

      })
      .catch(err => {
        alert('err:'+err+' dav2 resource: styledselections delete inner');
      })
      
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: styledselections delete outer');
    })

    // fetch(`${env.url_local_server}/api/workouts/styledselections/` + id, {
    //   method: 'DELETE'
    // })
    // const newStyledSelections = sObj.styledSelections.filter(styledSelection => styledSelection.id != id)
    // handleSetGlobal({ styledSelections: newStyledSelections });
    // //persist on the screen
    // sObj.displayContentChange = sObj.displayContentChange + 1;
  }
  const saveStyledSelection = (arg) => {
    // sObj.displayContentChange = sObj.displayContentChange + 1;//to make it scroll
    let data;
    // alert('saveStyledSelection: ' + arg);
    if(!Array.isArray(arg)){
      appDataAsync(`${env.url_local_server}/api/workouts/styledselections/`,'POST',arg,remote,0)
      // .then(res => res.json())
      .then(d => {data = d;
        data = JSON.parse(data);
        if(Array.isArray(data)){
          // data = [data];
          let v = [];
          data = data.map((value) => {v.push(value); return value;}).join(', ');
          data = v;
        }

        // let overlapLoc = [];
        // let overlap = 0;
        // let extra = 0;
        // console.log(selection);
        // console.log(content.slice(2138 - 59, 2202 - 59));
        // console.log(content.slice(2211 - 59, 2237 - 59));
        // console.log(content.slice(2138 - 59, 2237 - 59));
        if(Array.isArray(data) || typeof data === 'object'){

          // data.overlapLoc = [];
          // data.overlap = 0;
          // data.extra = 0;
          // overlapLoc = [];
          // overlap = 0;
          // extra = 0;
          // if(data.type !== 'tag') overlapLoc = overlapLocation(data, styledSelectionsGlobal, 'tag', 2, 3, '');
          // if(overlapLoc.length > 0){
          //   for(let j=overlapLoc[overlapLoc.length-1].tag.length-1;j>-1;j--){
          //     overlap = overlap + (overlapLoc[overlapLoc.length-1].tag[j].end - overlapLoc[overlapLoc.length-1].tag[j].start);
          //     if(overlapLoc[overlapLoc.length-1].tag[j+1]){
          //       // console.log(overlapLoc[overlapLoc.length-1].tag[j+1]);
          //       // console.log(overlapLoc[overlapLoc.length-1].tag[j]);
          //       // console.log(overlapLoc[overlapLoc.length-1].tag[j].start + ' - ' + overlapLoc[overlapLoc.length-1].tag[j+1].end);
          //       extra = extra + (overlapLoc[overlapLoc.length-1].tag[j].start - overlapLoc[overlapLoc.length-1].tag[j+1].end);
          //     }
          //   }
          //   if(overlapLoc[overlapLoc.length-1].tag.length === 1 || extra === 0) extra = overlapLoc[overlapLoc.length-1].tag[0].start - data.start;
          //   // extra = overlapLoc[overlapLoc.length-1].tag[0].start - data.start;
          //   // data.start = overlapLoc[overlapLoc.length-1].tag[0].end;
          //   // console.log('********');
          //   // console.log(data);
          //   // console.log(overlapLoc);
          //   // console.log(overlap);
          //   // console.log(extra);
          //   data.start = data.start + overlap + extra;
          //   data.overlapLoc = overlapLoc;
          //   data.overlap = overlap;
          //   data.extra = extra;
          // }

          handleSetGlobal({ styledSelections: [...sObj.styledSelections, data].sort(compareFn) });
        }else{
          arg.id = data;

          // arg.overlapLoc = [];
          // arg.overlap = 0;
          // arg.extra = 0;
          // overlapLoc = [];
          // overlap = 0;
          // extra = 0;
          // if(arg.type !== 'tag') overlapLoc = overlapLocation(arg, styledSelectionsGlobal, 'tag', 2, 3, '');
          // if(overlapLoc.length > 0){
          //   for(let j=overlapLoc[overlapLoc.length-1].tag.length-1;j>-1;j--){
          //     overlap = overlap + (overlapLoc[overlapLoc.length-1].tag[j].end - overlapLoc[overlapLoc.length-1].tag[j].start);
          //     if(overlapLoc[overlapLoc.length-1].tag[j+1]) extra = extra + (overlapLoc[overlapLoc.length-1].tag[j].start - overlapLoc[overlapLoc.length-1].tag[j+1].end);
          //   }
          //   if(overlapLoc[overlapLoc.length-1].tag.length === 1 || extra === 0) extra = overlapLoc[overlapLoc.length-1].tag[0].start - arg.start;
          //   // extra = overlapLoc[overlapLoc.length-1].tag[0].start - arg.start;
          //   // arg.start = overlapLoc[overlapLoc.length-1].tag[0].end;
          //   arg.start = arg.start + overlap + extra;
          //   arg.overlapLoc = overlapLoc;
          //   arg.overlap = overlap;
          //   arg.extra = extra;
          // }

          handleSetGlobal({ styledSelections: [...sObj.styledSelections, arg].sort(compareFn) });
        }
        // fetchStyledSelectionsAsync({reason: 'save', what: 'styledselections'})
        // .then(d => {data = d;
        //   console.log('>>>>>>>>>>>>>>')
        //   console.log(data);
        //   // console.log(sObj);
        //   setFormatting(false);
        //   setFormatting1(false);
        //   options.view = 'Styled';
        //   setCurrentView('Styled');

        //   let offset = parseInt(item.chapters.split(',')[options.chapter]);
        //   // console.log('handleChipsArrayClick');
        //   // console.log(rangesStyled);
        //   // console.log(rangesStyled2);
        //   // console.log(options.view);
        //   // console.log(selected);
        //   // console.log(offset);
        //   // console.log(selection.start);
        //   // console.log(selection.end);
        //   let offset = parseInt(item.chapters.split(',')[options.chapter]);
        //   options.position = rangesStyled2.findIndex((item)=>item.start + offset===selection.start || item.end + offset===selection.end);
        //   if(options.position === -1) options.position = 0;
        //   doScroll(1000, {reason: '', from: ''});
        // })
        // .catch(err => {
        //   console.log('error');
        //   console.log(err);
        // })

        // if(options.view.toLowerCase() === 'styled'){
          options.previousView = 'Styled';
          options.view = 'Styled';
          setCurrentView('Styled');
          
          let offset = parseInt(item.chapters.split(',')[options.chapter]);
          options.position = rangesStyled2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
          if(options.position === -1) options.position = 0;
          doScroll(1000, {reason: 'save', from: ''});
        // }else{
        //   if(options.view.toLowerCase() === 'commented'){
        //     options.previousView = 'Commented';
        //     options.view = 'Commented';
        //     setCurrentView('Commented');
            
        //     let offset = parseInt(item.chapters.split(',')[options.chapter]);
        //     options.position = rangesCommented2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
        //     if(options.position === -1) options.position = 0;
        //     doScroll(1000, {reason: '', from: ''});
        //   }
        // }

        // selection = {};
        // selected = [];
        selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'save', what: 'styledselections'});

      })
      .catch(err => {
        // arg.id = sObj.styledSelections.length+1;
        // handleSetGlobal({ styledSelections: [...sObj.styledSelections, arg] });
        alert('err:'+err+' dav2 resource: styledselections post');
      })

      // fetch(`${env.url_local_server}/api/workouts/styledselections/`, {
      //     method: 'POST',
      //     headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
      //     body: JSON.stringify(obj)
      //   })
      //   .then(res => res.json())
      //   .then(data => {
      //     handleSetGlobal({ styledSelections: [...sObj.styledSelections, data] });
      //     // console.log(sObj.styledSelections);
      //   })
      //   .catch(err => console.log(err))
    }else{//code below same as above just that this array loop
      let argArray = arg;
      let datas = [];
      let args = [];
      let counter = argArray.length;
      for(let i = 0; i< argArray.length; i++){
        appDataAsync(`${env.url_local_server}/api/workouts/styledselections/`,'POST',argArray[i],remote,0)
        // .then(res => res.json())
        .then(d => {data = d;
          data = JSON.parse(data);
          if(Array.isArray(data)){
            // data = [data];
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
          }
          
          if(Array.isArray(data) || typeof data === 'object'){
            datas.push(data);
            // handleSetGlobal({ styledSelections: [...sObj.styledSelections, data].sort(compareFn) });
          }else{
            argArray[i].id = data;
            args.push(argArray[i]);
            // handleSetGlobal({ styledSelections: [...sObj.styledSelections, arg].sort(compareFn) });
          }
          //updating the ui
          counter = counter - 1;
          if(counter === 0){
            if(datas.length > 0){
              handleSetGlobal({ styledSelections: [...sObj.styledSelections, ...datas].sort(compareFn) });
            }else{
              handleSetGlobal({ styledSelections: [...sObj.styledSelections, ...args].sort(compareFn) });
            }

            // fetchStyledSelectionsAsync({reason: 'save', what: 'styledselections'})
            // .then(d => {data = d;
            //   setFormatting(false);
            //   setFormatting1(false);
            //   options.view = 'Styled';
            //   setCurrentView('Styled');

            //   let offset = parseInt(item.chapters.split(',')[options.chapter]);
            //   options.position = rangesStyled2.findIndex((item)=>item.start + offset===selection.start || item.end + offset===selection.end);
            //   if(options.position === -1) options.position = 0;
            //   doScroll(1000, {reason: '', from: ''});
            // })
            // .catch(err => {
            //   console.log('error');
            //   console.log(err);
            // })
            
            // if(options.view.toLowerCase() === 'styled'){
              options.previousView = 'Styled';
              options.view = 'Styled';
              setCurrentView('Styled');
              
              let offset = parseInt(item.chapters.split(',')[options.chapter]);
              options.position = rangesStyled2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
              if(options.position === -1) options.position = 0;
              doScroll(1000, {reason: 'save', from: ''});
            // }else{
            //   if(options.view.toLowerCase() === 'commented'){
            //     options.previousView = 'Commented';
            //     options.view = 'Commented';
            //     setCurrentView('Commented');
                
            //     let offset = parseInt(item.chapters.split(',')[options.chapter]);
            //     options.position = rangesCommented2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
            //     if(options.position === -1) options.position = 0;
            //     doScroll(1000, {reason: '', from: ''});
            //   }
            // }

            // selection = {};
            // selected = [];
            selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'save', what: 'styledselections'});
          }

        })
        .catch(err => {
          // arg.id = sObj.styledSelections.length+1;
          // handleSetGlobal({ styledSelections: [...sObj.styledSelections, arg] });
          alert('err:'+err+' dav2 resource: styledselections post for array of objects');
        })
      }

      // doScroll(2000);
    }
  }
  const removeCommentedSelection = (id) => {
    // sObj.displayContentChange = sObj.displayContentChange + 1;//to make it scroll
    // sObj.displayContentChange = 0;//to make it not scroll
    // initials.isBack = false;//to make it not scroll
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/commentedselections/` + id,'DELETE','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      // commentedSelectionsGlobal2 = [];
      const newCommentedSelections = sObj.commentedSelections.filter(commentedSelection => commentedSelection.id.toString() != id.toString());
      handleSetGlobal({ commentedSelections: newCommentedSelections });
      selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'remove', what: 'commentedselections'});
      // initials.commentedSelectionsGlobal = initials.commentedSelectionsGlobal.filter(commentedSelection => commentedSelection.id.toString() != id.toString());//requires to re-render
      fetchCommentedSelectionsAsync({reason: 'remove', what: 'commentedselections'})
      .then(d=>{
        // options.view = 'Commented';
        // setCurrentView('Commented');
        
        // selection = {};//required to keep things in sync
        // selected = [];
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'remove', what: 'commentedselections'});

      })
      .catch(err => {
        alert('err:'+err+' dav2 resource: commentedselections delete inner');
      })

    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: commentedselections delete outer');
    })

    // fetch(`${env.url_local_server}/api/workouts/commentedselections/` + id, {
    //   method: 'DELETE'
    // })
    // const newCommentedSelections = sObj.commentedSelections.filter(commentedSelection => commentedSelection.id != id)
    // handleSetGlobal({ commentedSelections: newCommentedSelections });
    // //persist on the screen
    // sObj.displayContentChange = sObj.displayContentChange + 1;
  }
  const saveCommentedSelection = (arg) => {
    // sObj.displayContentChange = sObj.displayContentChange + 1;//to make it scroll
    let data;
    // alert('saveCommentedSelection: ' + arg);
    if(!Array.isArray(arg)){
      appDataAsync(`${env.url_local_server}/api/workouts/commentedselections/`,'POST',arg,remote,0)
      // .then(res => res.json())
      .then(d => {data = d;
        data = JSON.parse(data);
        if(Array.isArray(data)){
          // data = [data];
          let v = [];
          data = data.map((value) => {v.push(value); return value;}).join(', ');
          data = v;
        }

        // commentedSelectionsGlobal2 = [];
        // let overlapLoc = [];
        // let overlap = 0;
        // let extra = 0;
        if(Array.isArray(data) || typeof data === 'object'){

          // data.overlapLoc = [];
          // data.overlap = 0;
          // data.extra = 0;
          // overlapLoc = [];
          // overlap = 0;
          // extra = 0;
          // if(data.type !== 'tag') overlapLoc = overlapLocation(data, commentedSelectionsGlobal, 'tag', 2, 3, '');
          // if(overlapLoc.length > 0){
          //   for(let j=overlapLoc[overlapLoc.length-1].tag.length-1;j>-1;j--){
          //     overlap = overlap + (overlapLoc[overlapLoc.length-1].tag[j].end - overlapLoc[overlapLoc.length-1].tag[j].start);
          //     if(overlapLoc[overlapLoc.length-1].tag[j+1]){
          //       // console.log(overlapLoc[overlapLoc.length-1].tag[j+1]);
          //       // console.log(overlapLoc[overlapLoc.length-1].tag[j]);
          //       // console.log(overlapLoc[overlapLoc.length-1].tag[j].start + ' - ' + overlapLoc[overlapLoc.length-1].tag[j+1].end);
          //       extra = extra + (overlapLoc[overlapLoc.length-1].tag[j].start - overlapLoc[overlapLoc.length-1].tag[j+1].end);
          //     }
          //   }
          //   if(overlapLoc[overlapLoc.length-1].tag.length === 1 || extra === 0) extra = overlapLoc[overlapLoc.length-1].tag[0].start - data.start;
          //   // extra = overlapLoc[overlapLoc.length-1].tag[0].start - data.start;
          //   // data.start = overlapLoc[overlapLoc.length-1].tag[0].end;
          //   // console.log('********');
          //   // console.log(data);
          //   // console.log(overlapLoc);
          //   // console.log(overlap);
          //   // console.log(extra);
          //   data.start = data.start + overlap + extra;
          //   data.overlapLoc = overlapLoc;
          //   data.overlap = overlap;
          //   data.extra = extra;
          // }

          handleSetGlobal({ commentedSelections: [...sObj.commentedSelections, data].sort(compareFn) });
        }else{
          arg.id = data;

          // arg.overlapLoc = [];
          // arg.overlap = 0;
          // arg.extra = 0;
          // overlapLoc = [];
          // overlap = 0;
          // extra = 0;
          // if(arg.type !== 'tag') overlapLoc = overlapLocation(arg, commentedSelectionsGlobal, 'tag', 2, 3, '');
          // if(overlapLoc.length > 0){
          //   for(let j=overlapLoc[overlapLoc.length-1].tag.length-1;j>-1;j--){
          //     overlap = overlap + (overlapLoc[overlapLoc.length-1].tag[j].end - overlapLoc[overlapLoc.length-1].tag[j].start);
          //     if(overlapLoc[overlapLoc.length-1].tag[j+1]) extra = extra + (overlapLoc[overlapLoc.length-1].tag[j].start - overlapLoc[overlapLoc.length-1].tag[j+1].end);
          //   }
          //   if(overlapLoc[overlapLoc.length-1].tag.length === 1 || extra === 0) extra = overlapLoc[overlapLoc.length-1].tag[0].start - arg.start;
          //   // extra = overlapLoc[overlapLoc.length-1].tag[0].start - arg.start;
          //   // arg.start = overlapLoc[overlapLoc.length-1].tag[0].end;
          //   arg.start = arg.start + overlap + extra;
          //   arg.overlapLoc = overlapLoc;
          //   arg.overlap = overlap;
          //   arg.extra = extra;
          // }

          handleSetGlobal({ commentedSelections: [...sObj.commentedSelections, arg].sort(compareFn) });
        }
        
        // fetchCommentedSelectionsAsync({reason: 'save', what: 'commentedselections'})
        // .then(d => {data = d;
        //   setFormatting(false);
        //   setFormatting1(false);
        //   options.view = 'Commented';
        //   setCurrentView('Commented');
          
        //   let offset = parseInt(item.chapters.split(',')[options.chapter]);
        //   options.position = rangesCommented2.findIndex((item)=>item.start + offset===selection.start || item.end + offset===selection.end);
        //   if(options.position === -1) options.position = 0;
        //   doScroll(1000, {reason: '', from: ''});
        // })
        // .catch(err => {
        //   console.log('error');
        //   console.log(err);
        // })

        // if(options.view.toLowerCase() === 'styled'){
          options.previousView = 'Styled';
          options.view = 'Styled';
          setCurrentView('Styled');
          
          let offset = parseInt(item.chapters.split(',')[options.chapter]);
          options.position = rangesStyled2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
          if(options.position === -1) options.position = 0;
          doScroll(1000, {reason: 'save', from: ''});
        // }else{
        //   if(options.view.toLowerCase() === 'commented'){
        //     options.previousView = 'Commented';
        //     options.view = 'Commented';
        //     setCurrentView('Commented');
            
        //     let offset = parseInt(item.chapters.split(',')[options.chapter]);
        //     options.position = rangesCommented2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
        //     if(options.position === -1) options.position = 0;
        //     doScroll(1000, {reason: '', from: ''});
        //   }
        // }

        // selection = {};
        // selected = [];
        selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'save', what: 'commentedselections'});
      })
      .catch(err => {
        alert('err:'+err+' dav2 resource: commentedselections post');
      })

      // fetch(`${env.url_local_server}/api/workouts/commentedselections/`, {
      //     method: 'POST',
      //     headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
      //     body: JSON.stringify(obj)
      //   })
      //   .then(res => res.json())
      //   .then(data => {
      //     handleSetGlobal({ commentedSelections: [...sObj.commentedSelections, data] });
      //     // console.log(sObj.commentedSelections);
      //   })
      //   .catch(err => console.log(err))
    }else{
      let argArray = arg;
      let datas = [];
      let args = [];
      let counter = argArray.length;
      for(let i = 0; i< argArray.length; i++){
        appDataAsync(`${env.url_local_server}/api/workouts/commentedselections/`,'POST',argArray[i],remote,0)
        // .then(res => res.json())
        .then(d => {data = d;
          data = JSON.parse(data);
          if(Array.isArray(data)){
            // data = [data];
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
          }

          if(Array.isArray(data) || typeof data === 'object'){
            datas.push(data);
            // handleSetGlobal({ commentedSelections: [...sObj.commentedSelections, data].sort(compareFn) });
          }else{
            arg.id = data;
            argArray[i].id = data;
            args.push(argArray[i]);
            // handleSetGlobal({ commentedSelections: [...sObj.commentedSelections, arg].sort(compareFn) });
          }

          //updating the ui
          counter = counter - 1;
          if(counter === 0){
            if(datas.length > 0){
              handleSetGlobal({ commentedSelections: [...sObj.commentedSelections, ...datas].sort(compareFn) });
            }else{
              handleSetGlobal({ commentedSelections: [...sObj.commentedSelections, ...args].sort(compareFn) });
            }

            // fetchCommentedSelectionsAsync({reason: 'save', what: 'commentedselections'})
            // .then(d => {data = d;
            //   setFormatting(false);
            //   setFormatting1(false);
            //   options.view = 'Commented';
            //   setCurrentView('Commented');
              
            //   let offset = parseInt(item.chapters.split(',')[options.chapter]);
            //   options.position = rangesCommented2.findIndex((item)=>item.start + offset===selection.start || item.end + offset===selection.end);
            //   if(options.position === -1) options.position = 0;
            //   doScroll(1000, {reason: '', from: ''});
            // })
            // .catch(err => {
            //   console.log('error');
            //   console.log(err);
            // })

            // if(options.view.toLowerCase() === 'styled'){
              options.previousView = 'Styled';
              options.view = 'Styled';
              setCurrentView('Styled');
              
              let offset = parseInt(item.chapters.split(',')[options.chapter]);
              options.position = rangesStyled2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
              if(options.position === -1) options.position = 0;
              doScroll(1000, {reason: 'save', from: ''});
            // }else{
            //   if(options.view.toLowerCase() === 'commented'){
            //     options.previousView = 'Commented';
            //     options.view = 'Commented';
            //     setCurrentView('Commented');
                
            //     let offset = parseInt(item.chapters.split(',')[options.chapter]);
            //     options.position = rangesCommented2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
            //     if(options.position === -1) options.position = 0;
            //     doScroll(1000, {reason: '', from: ''});
            //   }
            // }

            // selection = {};
            // selected = [];
            selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'save', what: 'commentedselections'});
          }

        })
        .catch(err => {
          alert('err:'+err+' dav2 resource: commentedselections post for array of objects');
        })
      }
      
      // doScroll(2000);
    }
  }

  const handleChipsArrayClick = (highlighter, comment) => {
    let userSelectedText = getUserSelectedText();
    let range = getUserSelectedRange();
    let txt = getUserSelectedTextLeft();

    // console.log(userSelectedText);

    let offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, txt.length).offset;
    // console.log('handleChipsArray offset: ' + offset);//also works with this and i can't tell why
    offset = parseInt(item.chapters.split(',')[options.chapter]);
    // console.log('handleChipsArray offset2: ' + offset);
    // let start = txt.length+offset;
    // let end = txt.length+userSelectedText.toString().length+offset;
    
    let start = selection.start;
    let end = selection.end;
    let saveArray = [];
    let startOriginal = start;
    let endOriginal = end;

    // ### start of reduced by tags
    if(initials.isStyledTags){        
      let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
      for(let i=0;i<tagP.length;i++){// paragraph tag difference
        if(tagP[i].start < start - offset) diff = diff + 3;
      }
      startOriginal = startOriginal + diff;
      endOriginal = endOriginal + diff;
      // start = start + diff;
      // end = end + diff;
    }
    // ### end of reduced by tags

    let cbdResult = ContentBreakDown('', 'less', {type: ''}, startOriginal, endOriginal, offset, 0, initials.content.toString(), initials.content.toString());
    // ### start of reduced by tags
    if(initials.isStyledTags){
      for(let j=cbdResult.length-1;j>-1;j--){
        let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
        for(let i=0;i<tagP.length;i++){// paragraph tag difference
          if(tagP[i].start < cbdResult[j].start) diff = diff + 3;
          // if(tagP[i].start < cbdResult[j].start || (tagP[i].start < endOriginal)) diff = diff + 3;
          // diff = diff + 3;
        }
        cbdResult[j].start = cbdResult[j].start - diff;
        cbdResult[j].end = cbdResult[j].end - diff;
      }
    }
    // ### end of reduced by tags

    let isDuplicate = false;
    // alert('handleChipsArrayClick: ' + highlighter + '  ' + comment);
    if(Object.keys(highlighter).length != 0){
      //check duplicate
      for(let i=initials.styledSelectionsGlobal.length-1;i>-1;i--){
        for(let j=cbdResult.length-1;j>-1;j--){
          if(initials.styledSelectionsGlobal[i].type !== 'tag' && cbdResult[j].type !== 'tag'){
            if(cbdResult[j].start <= initials.styledSelectionsGlobal[i].start && cbdResult[j].end > initials.styledSelectionsGlobal[i].start){
              isDuplicate = true;
              // console.log(cbdResult[j].start + ' - ' + cbdResult[j].end);
              // console.log(initials.styledSelectionsGlobal[i].start + ' - ' + initials.styledSelectionsGlobal[i].end);
              // console.log(initials.content.toString().slice(cbdResult[j].start-offset,cbdResult[j].end-offset));
              // console.log('----------------');
              // console.log(initials.content.toString().slice(initials.styledSelectionsGlobal[i].start-offset,initials.styledSelectionsGlobal[i].end-offset));
            };
            if(cbdResult[j].start >= initials.styledSelectionsGlobal[i].start && cbdResult[j].end <= initials.styledSelectionsGlobal[i].end){
              isDuplicate = true;
            };
            // if(cbdResult[j].start >= values.styledSelections[i].start && cbdResult[j].end <= values.styledSelections[i].end){
            //   isDuplicate = true;
            // }
          }else{
            if(cbdResult[j].start <= initials.styledSelectionsGlobal[i].start && cbdResult[j].end > initials.styledSelectionsGlobal[i].start){
              // cbdResult[j].start = initials.styledSelectionsGlobal[i].end;//exclude the tags
              // isDuplicate = true;
            };
            if(cbdResult[j].start >= initials.styledSelectionsGlobal[i].start && cbdResult[j].end <= initials.styledSelectionsGlobal[i].end){
              isDuplicate = true;
            };
          }
        }
      }
      cbdResult = ContentBreakDown('', 'less', {type: ''}, startOriginal-offset, endOriginal-offset, offset, 0, initials.content.toString(), initials.content.toString());
      console.log(cbdResult);
      // ### start of reduced by tags
      if(initials.isStyledTags){
        for(let j=cbdResult.length-1;j>-1;j--){
          let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
          for(let i=0;i<tagP.length;i++){// paragraph tag difference
            if(tagP[i].start < cbdResult[j].start) diff = diff + 3;
            // if(tagP[i].start < cbdResult[j].start || (tagP[i].start < endOriginal)) diff = diff + 3;
            // diff = diff + 3;
            console.log(tagP[i].start + ' - ' + tagP[i].end);
          }
          cbdResult[j].start = cbdResult[j].start - diff;
          cbdResult[j].end = cbdResult[j].end - diff;

          if(cbdResult.length === 3 && cbdResult[1].type === 'tag'){
            if(j === 0){
              // cbdResult[j].start = cbdResult[j].start + 3;
              cbdResult[j].end = cbdResult[j].end + 3;
            }
          }else{
            if(cbdResult.length === 1 && (cbdResult[0].start + 3) === (start - offset) && (cbdResult[0].end + 3) === (end - offset)){
              cbdResult[j].start = cbdResult[j].start + 3;
              cbdResult[j].end = cbdResult[j].end + 3;
            }
          }

        }
      }
      // ### end of reduced by tags
      console.log('------------cbdResult--------------');
      // console.log((cbdResult[0].start) + ' - ' + (cbdResult[0].end));
      console.log((start - offset) + ' - ' + (end - offset));
      console.log((selection.start - offset) + ' - ' + (selection.end - offset));
      
      // styleSelected(range, highlighter, {});
      // setRangesMatched[{ start: range[0], end: range[1], style: { backgroundColor: highlighter.backgroundColor, fontSize: fs }}];
      // setSelectionBackgroundColor(highlighter.backgroundColor);
      // console.log(isDuplicate);
      // console.log(txt.length+offset + ' to ' + (txt.length+userSelectedText.toString().length+offset));
      // console.log(selection);
      // console.log('offset: ' + offset);
      // console.log('userSelectedText: ' + userSelectedText);
      if(sObj.title && !isDuplicate){
        saveArray = [];
        if((cbdResult.filter((item)=>item.type !== 'tag')).length === 1 && !(selection && Object.keys(selection).length === 0 && userSelectedText!=='')){
          let cbd = cbdResult.filter((item)=>item.type !== 'tag')[0];
          // console.log('handleChipsArray rangesStyled');
          // console.log(rangesStyled);
          // console.log(cbdResult);
          // options.position = rangesStyled.findIndex((item)=>item.start===cbd.start);
          options.start = cbdResult[0].start+offset;
          options.end = cbdResult[0].end+offset;
          saveStyledSelection(remote?{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: cbdResult[0].start+offset, end: cbdResult[0].end+offset, highlighter: highlighter}:{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: cbdResult[0].start+offset, end: cbdResult[0].end+offset, highlighter: highlighter.backgroundColor});
        }else{
          let cbd = cbdResult.filter((item)=>item.type !== 'tag')[0];
          for(let j=cbdResult.length-1;j>-1;j--){
            if(cbdResult[j].type !== 'tag'){
              // saveStyledSelection(remote?{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: txt.length+offset, end: txt.length+userSelectedText.toString().length+offset, highlighter: highlighter}:{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: txt.length+offset, end: txt.length+userSelectedText.toString().length+offset, highlighter: highlighter.backgroundColor});
              if(selection && Object.keys(selection).length === 0 && userSelectedText!==''){
                // saveStyledSelection(remote?{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: selectionRange[0], end: selectionRange[1], highlighter: highlighter}:{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: selectionRange[0], end: selectionRange[1], highlighter: highlighter.backgroundColor});
              }else{
                // options.position = rangesStyled.findIndex((item)=>item.start===cbd.start);
                options.start = cbdResult[j].start+offset;
                options.end = cbdResult[j].end+offset;
                saveArray.push(remote?{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: cbdResult[j].start+offset, end: cbdResult[j].end+offset, highlighter: highlighter}:{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: cbdResult[j].start+offset, end: cbdResult[j].end+offset, highlighter: highlighter.backgroundColor});
              }
            }
          }
          saveStyledSelection(saveArray);
        }
      }
      
      //persist on the screen
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // displayContentChange = 0;
      // initials.refreshCount = 0;

      // setFormatting(false);
      // setFormatting1(false);
      // options.view = 'Styled';
      // setCurrentView('Styled');
      // console.log('handleChipsArrayClick');
      // console.log(rangesStyled);
      // console.log(rangesStyled2);
      // console.log(options.view);
      // console.log(selected);
      // console.log(offset);
      // console.log(selection.start);
      // console.log(selection.end);
      // options.position = rangesStyled.findIndex((item)=>item.start + offset===selection.start || item.end + offset===selection.end);
      // if(options.position === -1) options.position = 0;
      // doScroll(1000, {reason: '', from: ''});
    };
    if(Object.keys(comment).length != 0){
      //check duplicate
      for(let i=initials.commentedSelectionsGlobal.length-1;i>-1;i--){
        for(let j=cbdResult.length-1;j>-1;j--){
          if(initials.commentedSelectionsGlobal[i].type !== 'tag' && cbdResult[j].type !== 'tag'){
            if(cbdResult[j].start <= initials.commentedSelectionsGlobal[i].start && cbdResult[j].end > initials.commentedSelectionsGlobal[i].start){
              isDuplicate = true;
            };
            if(cbdResult[j].start >= initials.commentedSelectionsGlobal[i].start && cbdResult[j].end <= initials.commentedSelectionsGlobal[i].end){
              isDuplicate = true;
            };
          }else{
            if(cbdResult[j].start <= initials.commentedSelectionsGlobal[i].start && cbdResult[j].end > initials.commentedSelectionsGlobal[i].start){
              // cbdResult[j].start = initials.commentedSelectionsGlobal[i].end;//exclude the tags
              // isDuplicate = true;
            };
            if(cbdResult[j].start >= initials.commentedSelectionsGlobal[i].start && cbdResult[j].end <= initials.commentedSelectionsGlobal[i].end){
              isDuplicate = true;
            };
          }
        }
      }
      cbdResult = ContentBreakDown('', 'less', {type: ''}, startOriginal-offset, endOriginal-offset, offset, 0, initials.content.toString(), initials.content.toString());
      // ### start of reduced by tags
      if(initials.isStyledTags){
        for(let j=cbdResult.length-1;j>-1;j--){
          let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
          for(let i=0;i<tagP.length;i++){// paragraph tag difference
            if(tagP[i].start < cbdResult[j].start) diff = diff + 3;
            // if(tagP[i].start < cbdResult[j].start || (tagP[i].start < endOriginal)) diff = diff + 3;
            // diff = diff + 3;
          }
          cbdResult[j].start = cbdResult[j].start - diff;
          cbdResult[j].end = cbdResult[j].end - diff;

          if(cbdResult.length === 3 && cbdResult[1].type === 'tag'){
            if(j === 0){
              // cbdResult[j].start = cbdResult[j].start + 3;
              cbdResult[j].end = cbdResult[j].end + 3;
            }
          }else{
            if(cbdResult.length === 1 && (cbdResult[0].start + 3) === (start - offset) && (cbdResult[0].end + 3) === (end - offset)){
              cbdResult[j].start = cbdResult[j].start + 3;
              cbdResult[j].end = cbdResult[j].end + 3;
            }
          }

        }
      }
      // ### end of reduced by tags

      // saving commented selection to database
      if(sObj.title && !isDuplicate){
        saveArray = [];
        if((cbdResult.filter((item)=>item.type !== 'tag')).length === 1 && !(selection && Object.keys(selection).length === 0 && userSelectedText!=='')){
          let cbd = cbdResult.filter((item)=>item.type !== 'tag')[0];
          // options.position = rangesCommented.findIndex((item)=>item.start===cbd.start);
          options.start = cbdResult[0].start+offset;
          options.end = cbdResult[0].end+offset;
          saveCommentedSelection(remote?{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: cbdResult[0].start+offset, end: cbdResult[0].end+offset, comment: comment}:{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: cbdResult[0].start+offset, end: cbdResult[0].end+offset, comment: comment.comment});
        }else{
          let cbd = cbdResult.filter((item)=>item.type !== 'tag')[0];
          for(let j=cbdResult.length-1;j>-1;j--){
            if(cbdResult[j].type !== 'tag'){
              if(selection && Object.keys(selection).length === 0 && userSelectedText!==''){
                // saveCommentedSelection(remote?{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: selectionRange[0], end: selectionRange[1], comment: comment}:{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: selectionRange[0], end: selectionRange[1], comment: comment.comment});
              }else{
                // options.position = rangesCommented.findIndex((item)=>item.start===cbd.start);
                options.start = cbdResult[j].start+offset;
                options.end = cbdResult[j].end+offset;
                saveArray.push(remote?{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: cbdResult[j].start+offset, end: cbdResult[j].end+offset, comment: comment}:{isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: cbdResult[j].start+offset, end: cbdResult[j].end+offset, comment: comment.comment});
              }
            }
          }
          saveCommentedSelection(saveArray);
        }
      }
      
      //persist on the screen
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // displayContentChange = 0;
      // initials.refreshCount = 0;

      // setFormatting(false);
      // setFormatting1(false);
      // options.view = 'Commented';
      // setCurrentView('Commented');
      // options.position = rangesCommented2.findIndex((item)=>item.start + offset===selection.start || item.end + offset===selection.end);
      // if(options.position === -1) options.position = 0;
      // doScroll(1000, {reason: '', from: ''});
    };
    // }
    // selection = {};
    // selected = [];
    // sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
    // setFormatting(false);
    // setFormatting2(false); setFormatting1(false);
  }//...

  const removeTextToSpeech = (id) => {
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/texttospeech/` + id,'DELETE','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      const newTextToSpeech = sObj.textToSpeech.filter(textToSpeech => textToSpeech.id != id)
      handleSetGlobal({ textToSpeech: newTextToSpeech });
      // setValues({content: values.content, styledSelections: newStyledSelections, commentedSelections: values.commentedSelections, textToSpeech: values.textToSpeech, highlighters: values.highlighters});
      selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'texttospeech', what: 'texttospeech'});
      //persist on the screen
      sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
      // setFormatting(false);
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: texttospeech');
    })

    
    // if(Array.isArray(id)){
    //   fetch(`${env.url_local_server}/api/workouts/texttospeech?id=` + id, {
    //   method: 'DELETE'
    //   })
    //   const newTextToSpeech = sObj.textToSpeech.filter(textToSpeech => !id.includes(textToSpeech.id))
    //   handleSetGlobal({ textToSpeech: newTextToSpeech });
    // }else{
    //   fetch(`${env.url_local_server}/api/workouts/texttospeech/` + id, {
    //   method: 'DELETE'
    //   })
    //   const newTextToSpeech = sObj.textToSpeech.filter(textToSpeech => textToSpeech.id != id)
    //   handleSetGlobal({ textToSpeech: newTextToSpeech });
    // };
    // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections);
    // sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
    // // console.log(global);
  }
  const saveTextToSpeech = (arg) => {
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/texttospeech/`,'POST',arg,remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }

      if(Array.isArray(data) || typeof data === 'object'){
        handleSetGlobal({ textToSpeech: [...sObj.textToSpeech, data].sort(compareFn2) });
      }else{
        arg.id = data;
        // alert('saveStyledSelection'+data);
        // alert('saveStyledSelection'+arg);
        handleSetGlobal({ textToSpeech: [...sObj.textToSpeech, arg].sort(compareFn2) });
      }
      selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'texttospeech', what: 'texttospeech'});
      // sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
      // setFormatting(false);
    })
    .catch(err => {
      // arg.id = sObj.styledSelections.length+1;
      // handleSetGlobal({ styledSelections: [...sObj.styledSelections, arg] });
      alert('err:'+err+' dav2 resource: texttospeech');
    })

    // fetch(`${env.url_local_server}/api/workouts/texttospeech/`, {
    //   method: 'POST',
    //   headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
    //   body: JSON.stringify(obj)
    //   })
    //   .then(res => res.json())
    //   .then(data => {
    //   handleSetGlobal({ textToSpeech: [...sObj.textToSpeech, data].sort(compareFn2) });
    //   // console.log(global);
    //   selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections);
    //   sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
    //   })
    //   .catch(err => console.log(err))
  }

  const handleReset = (what, value, index) => {
    // console.log(sObj.availableVoices);
    // console.log(Speech.maxSpeechInputLength);

    // let voices = [0, 1, 2];
    // let pitches = [0, 0.5, 1];
    // let rates = [0, 0.5, 0.8, 1];
    // if(what === 'voice') initials.media.voice = voices[(voices.findIndex(voice => voice === initials.media.voice) + 1) % voices.length];
    // if(what === 'pitch') initials.media.pitch = pitches[(pitches.findIndex(pitch => pitch === initials.media.pitch) + 1) % pitches.length];
    // if(what === 'rate') initials.media.rate = rates[(rates.findIndex(rate => rate === initials.media.rate) + 1) % rates.length];

    if(what === 'voice') initials.media.voice = value;
    if(what === 'pitch') initials.media.pitch = value;
    if(what === 'rate') initials.media.rate = value;

    // console.log(initials.media);
  }
  const handleMediaClick = (e, modeUser, what, content) => {
    let offset = parseInt(item.chapters.split(',')[options.chapter]);
    // if('speechSynthesis' in window){
        // console.log("Web Speech API supported!")
        // return;

        // const synth = require('react-native-speech');
        // const synth = window.speechSynthesis
        modeUser = modeUser.trim();
        // console.log(modeUser);
        
        if(mode == 'play' && modeUser != 'pause') {Speech.stop(); setMode('stop');}
        if(modeUser != 'stop') Speech.speak(what + modeUser);
        if(modeUser == 'play'){
          // console.log('play');
          // console.log(sObj.textToSpeech);
          // console.log(textToSpeechGlobal);

          if(options.view.toLowerCase() === 'selected'){
            options.position = rangesSelected2.findIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
          }else{
            if(options.view.toLowerCase() === 'matches'){
              options.position = rangesMatched2.findIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
            }else{
              if(options.view.toLowerCase() === 'styled'){
                options.position = rangesStyled2.findIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
              }else{
                if(options.view.toLowerCase() === 'commented'){
                  options.position = rangesCommented2.findIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
                }
              }
            }
          }
          if(options.position === -1) options.position = 0;
          // sObj.displayContentChange = sObj.displayContentChange + 1;
          doScroll(1000, {reason: '', from: ''});

          if(mode !== 'pause'){
            // let userSelectedText = getUserSelectedText();
            let userSelectedText = content.toString().slice(selection.start - offset, selection.end - offset);
            if(!userSelectedText.toString()){
              if(textToSpeechGlobal && textToSpeechGlobal[textToSpeechGlobal.length-1] && textToSpeechGlobal[textToSpeechGlobal.length-1].mode === 'pause'){
                // console.log('textToSpeechGlobal');
                position = textToSpeechGlobal[textToSpeechGlobal.length-1].position;
                word = textToSpeechGlobal[textToSpeechGlobal.length-1].word;
                // start = sObj.textToSpeech[0].start + sObj.textToSpeech[0].position;
                // end = sObj.textToSpeech[0].start + sObj.textToSpeech[0].position + 100;
                start = textToSpeechGlobal[textToSpeechGlobal.length-1].start;
                end = textToSpeechGlobal[textToSpeechGlobal.length-1].end;
                ourText = content.slice(start,Speech.maxSpeechInputLength-200)
              }else{
                // console.log('content');
                //reset first
                if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal.map(obj => obj.id));
                position=0;
                word = "";
                start = 0;
                end = 2000;
                ourText = "";

                if(initials.isContentPartial){
                  if(initials.useScrollView){
                    ourText = content.slice(initials.scrollViewData[0].start,Speech.maxSpeechInputLength-200)
                  }else{
                    ourText = content.slice(initials.flatListData[0].start4,Speech.maxSpeechInputLength-200)
                  }
                }else{
                  ourText = content.slice(start,Speech.maxSpeechInputLength-200)
                  // ourText = p.slice(start,2000)
                }
                
              }
            }else{
              position = 0;
              word = "";
              start = selection.start; //getUserSelectedRange[0];
              end = selection.end; //getUserSelectedRange[1];
              ourText = userSelectedText.toString();
            }
            // console.log("position: " + position);
            // console.log("word: " + word);
            // console.log("start: " + start);
            // console.log("end: " + end);
            // console.log("ourText: " + ourText);

            // let voices = speechSynthesis.getVoices()
            // let utterThis = new SpeechSynthesisUtterance(ourText)
            // utterThis.lang = 'en-UK'
            // utterThis.rate = 1
            // utterThis.volume = 1
            // utterThis.pitch = 1
            // utterThis.voice = voices[1]
            // // utterThis.addEventListener('boundary', (event) => {
            // //   console.log(`${event.name} boundary reached after ${event.elapsedTime} seconds.`);
            // // });
            // utterThis.onboundary = function(e){
            // // console.log(utterThis.text.slice(e.charIndex,e.charIndex+e.charLength))
            // position = position + e.charIndex;
            // word = e.target.text.toString().slice(e.charIndex,e.charIndex+e.charLength);
            // // console.log(currentWord);
            // // console.log(position);

            // //code to highlight whiles speaking
            // let nodeWithSelectionObj = getNodeWithSelection(e.charIndex, e.charIndex+e.charLength);
            // // console.log(nodeWithSelectionObj)
            // let range = new Range();
            // range.setStart(nodeWithSelectionObj.node, nodeWithSelectionObj.start);
            // range.setEnd(nodeWithSelectionObj.node, nodeWithSelectionObj.end);
            // styleSelected(range, {backgroundColor: 'orange'}, {});
            
            // // // code to scroll
            // // // console.log(sObj.matches)
            // // if(sObj.matches && sObj.matches.length > 0){
            // //   const matchesObj = JSON.parse(sObj.matches);
            // //   const matchObj1 = matchesObj[sObj.mainposition];
            // //   // console.log(matchObj1);
            // //   if(matchObj1){
            // //     const matchObj2 = matchObj1.matches[sObj.position];
            // //     // console.log(matchObj2);
            // //     let newRange = getRange(p, matchObj2.match, matchObj2.start, matchObj2.end);
            // //     // let newRange = getRange(p, 'preaching', 96326, 96335);
            // //     // let newRange = getRange(p, 'preaching', 47612, 47621);
            // //     // let newRange = getRange(p, 'preaching', 133886, 133895);
            // //     // window.scrollTo(newRange.getBoundingClientRect().left, newRange.getBoundingClientRect().top)
            // //     window.scrollTo(window.scrollX + newRange.getBoundingClientRect().left - 400, window.scrollY + newRange.getBoundingClientRect().top - 60)

            // //     // // document.getElementsByTagName('h2')[3].scrollIntoView({ behavior: 'smooth' }); // { behavior: "smooth", block: "start", inline: "nearest" }
            // //     // // document.elementFromPoint(x, y)
            // //     // //window.scrollX/window.scrollY/window.scrollTop/window.scrollLeft to get the current scroll
            // //     // //scrollBy(x,y) scrolls the page relative to the current scroll position
            // //     // //scrollTo(x,y) scrools the page absolute to the document root
            // //     // //elem.scrollIntoView(top) scrolls the page to make elem visible where top is boolean true or false
            // //     // //document.body.style.overflow = "hidden" makes the document unscrollable
            // //     // //elem.getBoundingClientRect()  returns position of elem relative to the viewport of thw window
            // //   }
            // // }
            // }

            Speech.speak(ourText, {
              // voice: "com.apple.ttsbundle.Samantha-compact",
              _voiceIndex: initials.media.voice,
              language: "en",
              pitch: initials.media.pitch,
              rate: initials.media.rate,
              // onStart: () => {},
              // onDone: () => {},
              // onStopped: () => {},
              onError: err => {},
              onBoundary:(boundaries) => {
                const {charIndex, charLength} = boundaries;
                position = position + 1;
                start = charIndex;
                end = charIndex + charLength;
                word = ourText.substring(charIndex, charIndex + charLength)
                // console.log(boundaries, word);
              },
            })
            // remote?Speech.speak(ourText):Speech.speak(ourText.slice(0,10))
            // Speech.speak(ourText);
            // alert('speak');
            // synth.stop()//this one is supposed to be used on speach recognition not speach synthesis
            // synth.pause()
            // synth.resume()
            // synth.cancel()

            // ourText = "Hey there what's up!!!!"
            // utterThis = new SpeechSynthesisUtterance(ourText)
            // synth.speak(utterThis)
          }else{
            // let userSelectedText = getUserSelectedText();
            let userSelectedText = content.toString().slice(selection.start - offset, selection.end - offset);
            if(!userSelectedText.toString()){
              if(textToSpeechGlobal && textToSpeechGlobal[textToSpeechGlobal.length-1] && textToSpeechGlobal[textToSpeechGlobal.length-1].mode === 'pause'){
                // console.log('textToSpeechGlobal');
                position = textToSpeechGlobal[textToSpeechGlobal.length-1].position;
                word = textToSpeechGlobal[textToSpeechGlobal.length-1].word;
                start = textToSpeechGlobal[textToSpeechGlobal.length-1].start;
                end = textToSpeechGlobal[textToSpeechGlobal.length-1].end;
                ourText = content.slice(start,Speech.maxSpeechInputLength-200)
              }else{
                // console.log('content');
                //reset first
                if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal.map(obj => obj.id));
                position=0;
                word = "";
                start = 0;
                end = 2000;
                ourText = "";

                if(initials.isContentPartial){
                  if(initials.useScrollView){
                    ourText = content.slice(initials.scrollViewData[0].start,Speech.maxSpeechInputLength-200)
                  }else{
                    ourText = content.slice(initials.flatListData[0].start4,Speech.maxSpeechInputLength-200)
                  }
                }else{
                  ourText = content.slice(start,Speech.maxSpeechInputLength-200)
                  // ourText = p.slice(start,2000)
                }
               
              }
            }else{
              position = 0;
              word = "";
              start = selection.start; //getUserSelectedRange[0];
              end = selection.end; //getUserSelectedRange[1];
              ourText = userSelectedText.toString();
            }

            // if (Platform.OS !== 'android') {//resume does not work on android
            //   Speech.resume();
            // }else{
              Speech.speak(ourText, {
                // voice: "com.apple.ttsbundle.Samantha-compact",
                _voiceIndex: initials.media.voice,
                language: "en",
                pitch: initials.media.pitch,
                rate: initials.media.rate,
                // onStart: () => {},
                // onDone: () => {},
                // onStopped: () => {},
                onError: err => {},
                onBoundary:(boundaries) => {
                  const {charIndex, charLength} = boundaries;
                  position = position + 1;
                  start = charIndex;
                  end = charIndex + charLength;
                  word = ourText.substring(charIndex, charIndex + charLength)
                  // console.log(boundaries, word);
                },
              })
            // }
          }
        }else{
          // console.log("position: " + position);
          // console.log("word: " + word);
          // console.log("start: " + start)
          // console.log("end: " + end)
          // console.log("ourText: " + ourText)
          // Speech.speak(what + modeUser);
          if(modeUser == 'reset'){
            // if(sObj.title && sObj.textToSpeech && sObj.textToSpeech.length > 0) removeTextToSpeech(sObj.textToSpeech.map(obj => obj.id));
            // console.log(options);
            // console.log(sObj.title);
            // console.log(textToSpeechGlobal);
            // console.log(sObj.textToSpeech);
            // if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal.map(obj => obj.id));
            // selection = {};
            // selected = [];
            // setSelectionRangeLeft([0,0]);
            // setSelectionRange([0,0]);
            // setSelectionRangeRight([0,content.toString().length]);
            // setSelectionText('');
            if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal[textToSpeechGlobal.length - 1].id);
            // alert('reset');
            position=0;
            word = "";
            start = 0;
            end = 2000;
            ourText = "";
            console.log('reset');
            // console.log(sObj.textToSpeech);
            // console.log(textToSpeechGlobal);
          }else{
            if(modeUser == 'pause'){
              // Speech.pause();
              Speech.stop();
              // alert('pause');
              // const date = new Date();
              // let currentDay= String(date.getDate()).padStart(2, '0');
              // let currentMonth = String(date.getMonth()+1).padStart(2,"0");
              // let currentYear = date.getFullYear();
              // console.log(Date.now());
              let userSelectedText = content.toString().slice(selection.start - offset, selection.end - offset);
              if(!userSelectedText.toString()){
              if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal[textToSpeechGlobal.length - 1].id);
              if(sObj.title && mode == 'play') saveTextToSpeech({mode: modeUser, date: `${Date.now()}`, isStyledTags: initials.isStyledTags, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: start, end: end, position: position, word: word});
              }
              // // console.log("word: "+ word);
              // // console.log("position: "+ position);
            }else{
              if(modeUser == 'stop'){
                Speech.stop();
                if(mode == 'play'){
                // selection = {};
                // selected = [];
                // setSelectionRangeLeft([0,0]);
                // setSelectionRange([0,0]);
                // setSelectionRangeRight([0,content.toString().length]);
                // setSelectionText('');
                if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal[textToSpeechGlobal.length - 1].id);
                // alert('reset');
                position=0;
                word = "";
                start = 0;
                end = 2000;
                ourText = "";
                }
                console.log('stop/reset');
                // alert('stop');
                // Speech.cancel()
                // if(sObj.title && mode == 'play') saveTextToSpeech({mode: modeUser, date: `${Date.now()}`, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: start, end: end, position: position, word: word});
                // // console.log("word: "+ word);
                // // console.log("position: "+ position);
              }else{
                if(modeUser == 'settings'){
                  handleReset(what, '', '');
                }else{
                  console.log(modeUser)
                }
              }
            }
          }
        }
        setMode(modeUser);
    // }else{
    //     console.log("Web Speech API not supported :-(")
    // }
  }


  //...code from previously known ButtonAppBar
  const handleClick = (e, handleClickOpen) => {
    // console.log(e);
    
    let val = e;
    // if(e.target.innerText){
    //   val = e.target.innerText;
    // }else{
    //   if(e.target.textContent){
    //     val = e.target.textContent;
    //   };
    // };

    const copyTextToClipboard = async (text) => {
      Clipboard.setString(text+' (Book Title: '+sObj.title+')');
      // const text = await Clipboard.getString();
      
      // if ('clipboard' in navigator) {
      //   return await navigator.clipboard.writeText(text);
      // } else {
      //   return document.execCommand('copy', true, text);
      // }
    };

    let userSelectedText = getUserSelectedText();
    let range = getUserSelectedRange();
    // if(val.toLowerCase() !== "close"){
    // range.setStart(userSelectedText.anchorNode, userSelectedText.anchorOffset);
    // range.setEnd(userSelectedText.focusNode, userSelectedText.focusOffset);
    // }
    // alert(val)
    if(val.toLowerCase() === "copy"){
      let txt = getUserSelectedTextLeft();
      let offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, txt.length).offset;
      copyTextToClipboard(initials.content.toString().slice(selection.start-offset, selection.end-offset));
      // copyTextToClipboard(selectionText.toString());
    }else{
      if(val.toLowerCase() === "comment"){
        setPromptVisible(true);
        // let comment = promptText;
        // if (comment != null) {
        //   Alert.alert(comment);
        //   handleChipsArrayClick({},{comment: comment});
        // }
      }else{
        if(val.toLowerCase() === "remove"){
          // console.log(sObj.styledSelectionsGlobal);
          // console.log(selection);

          // let overlapLoc = [];
          // let overlap = 0;
          // let extra = 0;
          // for(let i=styledSelectionsGlobal.length-1;i>-1;i--){
          //   styledSelectionsGlobal[i].overlapLoc = [];
          //   styledSelectionsGlobal[i].overlap = 0;
          //   styledSelectionsGlobal[i].extra = 0;
          //   overlapLoc = [];
          //   overlap = 0;
          //   extra = 0;
          //   if(styledSelectionsGlobal[i].type !== 'tag') overlapLoc = overlapLocation(styledSelectionsGlobal[i], styledSelectionsGlobal, 'tag', 2, '');
          //   if(overlapLoc.length > 0){
          //     for(let j=overlapLoc[overlapLoc.length-1].tag.length-1;j>-1;j--){
          //       overlap = overlap + (overlapLoc[overlapLoc.length-1].tag[j].end - overlapLoc[overlapLoc.length-1].tag[j].start);
          //       if(overlapLoc[overlapLoc.length-1].tag[j+1]){
          //         // console.log(overlapLoc[overlapLoc.length-1].tag[j+1]);
          //         // console.log(overlapLoc[overlapLoc.length-1].tag[j]);
          //         // console.log(overlapLoc[overlapLoc.length-1].tag[j].start + ' - ' + overlapLoc[overlapLoc.length-1].tag[j+1].end);
          //         extra = extra + (overlapLoc[overlapLoc.length-1].tag[j].start - overlapLoc[overlapLoc.length-1].tag[j+1].end);
          //       }
          //     }
          //     if(overlapLoc[overlapLoc.length-1].tag.length === 1 || extra === 0) extra = overlapLoc[overlapLoc.length-1].tag[0].start - styledSelectionsGlobal[i].start;
          //     // console.log(overlap + '-' + extra);
          //     // extra = overlapLoc[overlapLoc.length-1].tag[0].start - styledSelectionsGlobal[i].start;
          //     // styledSelectionsGlobal[i].start = overlapLoc[overlapLoc.length-1].tag[0].end;
          //     styledSelectionsGlobal[i].start = styledSelectionsGlobal[i].start + overlap + extra;
          //     styledSelectionsGlobal[i].overlapLoc = overlapLoc;
          //     styledSelectionsGlobal[i].overlap = overlap;
          //     styledSelectionsGlobal[i].extra = extra;
          //   }
          // };
          // styledSelectionsGlobal = styledSelectionsGlobal.sort(compareFn);//necessary because of the shifted start position

          let txt = getUserSelectedTextLeft();
          let offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, txt.length).offset;
          let filter;
          if(options.view.toLowerCase() === 'styled'){
            // let filter = initials.styledSelectionsGlobal.filter( (s) => selection.start<=s.start && selection.end>=s.end );
            // filter = initials.styledSelectionsGlobal.filter( (s) => (s.start - s.overlap - s.extra)<=selection.start && s.end>=selection.end );//i needed to take into consideration the overlap and new line characters
            filter = initials.styledSelectionsGlobal.filter( (s) => parseInt(s.start)<=selection.start && parseInt(s.end)>=selection.end );
            if(filter[0]) removeStyledSelection(filter[0].id);
          }else{
            if(options.view.toLowerCase() === 'commented'){
            // filter = initials.commentedSelectionsGlobal.filter( (c) => selection.start<=c.start && selection.end>=c.end );
            // filter = initials.commentedSelectionsGlobal.filter( (c) => (c.start - c.overlap - c.extra)<=selection.start && c.end>=selection.end );
            filter = initials.commentedSelectionsGlobal.filter( (c) => parseInt(c.start)<=selection.start && parseInt(c.end)>=selection.end );
            // console.log(filter);
            if(filter[0]) removeCommentedSelection(filter[0].id);
            }
          }
          // setFormatting(false);
          // setFormatting2(false); setFormatting1(false);
        }else{
          if(val.toLowerCase() === "close"){
            handleMediaClick(e, 'stop', '');
            // handleIsBack(true);
            let uri = '/display';
            if(sObj.id) uri = uri + '/' + sObj.term + '-' + sObj.id + '-' + sObj.position + '?header=' + sObj.header + '&subheader=' + sObj.subheader + '&id=' + sObj.id + '&name=' + sObj.name + '&title=' + sObj.title + '&date=' + sObj.date + '&place=' + sObj.place + '&duration=' + sObj.duration + '&mainposition=' + sObj.mainposition + '&term=' + sObj.term + '&position=' + sObj.position+ '&isback=' + 'true';
            // displayUri(uri, {}, {chapter: -1, paragraph: -1, chapterParagraph: -1, chapterParagraphs: [], mainposition: options.mainposition, position: options.position, view: options.view}, options.mainposition, options.position, 'Search2');
            // console.log('sObj in handleClick');
            // console.log(sObj);
            let search = uri.slice(uri.indexOf('?')+1,);
            search.split('&').forEach((pair) => {
              if(pair !== '') {
                let splitpair = pair.split('=');
                let key = splitpair[0];
                sObj[key] = splitpair[1];
              }
            });
            // initials.displayContentChange = initials.displayContentChange + 1;//recently added
            initials.expandedValues2 = [initials.expandedValues2[0], initials.expandedValues2[1], true, true, initials.expandedValues2[4]];
            // initials.expandedValues2 = [initials.expandedValues2[0], [], true, true];
            initials.isBack = true;
            initials.displayContentChange = 0;
            if(initials.expandedValues2[1].length === 0) initials.searchTermP = [];
            // handleSetGlobal(sObj);

            // alert('setPage in handleClick');
            // selection = {}; selected = [];
            // displayContentChangeRedundantCheck = 0;
            initials.isBack = true;
            initials.page = 'Search2';
            setPage('Search2');
            sObj.displayContentChange = 0;
            initials.measuredChar = false; //setMeasuredChar(initials.measuredChar);
            initials.measured = false; //setMeasured(initials.measured);
            initials.measuredLine = false; //setMeasuredLine(initials.measuredLine);
            initials.selectedMeasuredCounter = 0;
            initials.matchesMeasuredCounter = 0;
            initials.styledMeasuredCounter = 0;
            initials.commentedMeasuredCounter = 0;
            initials.content = '';
            initials.loading = true;
            initials.dataCounter = 1;
            initials.selectionCounter = -1;//1//0
            initials.selectText.reason = '';
            initials.scrollViewData = [];
            initials.flatListData = [];
            initials.rangesSelected2 = [];//if commented. when it goes and comes back it does not work well
            initials.rangesMatched2 = [];
            initials.rangesStyled2 = [];
            initials.rangesCommented2 = [];
            // scrollToIndexCordSelected2 = [];
            // scrollToIndexCordMatches2 = [];
            // scrollToIndexCordStyled2 = [];
            // scrollToIndexCordCommented2 = [];
            // initials.styledSelectionsGlobal = [];
            // initials.commentedSelectionsGlobal = [];
            // initials.selectedSelectionsGlobal = [];
            // initials.textToSpeechGlobal = [];
            selection = {}; selected = [];
            options.from = 'Search';
            // props.exportDb();
            // setPage('Search2');
          }else{
            // selection = {};
            handleClickOpen();
          }
        }
      }
    }
  }//...

  const handleSetHighlighters = (highlighters) => {
    // let newValues = values;//recently commented out
    // newValues.highlighters = highlighters;//recently commented out
    // console.log('Display2, line 231, handleSetHightlighters')
    // console.log(newValues)
    // console.log(sObj);
    handleSetGlobal({highlighters: highlighters});
    setModalOpen(true);
    // if(!formatting1) setModalOpen(true);
    // setValues(newValues);
    // console.log(sObj);
  }
  const handleSetStyledSelections = (styledSelections) => {
    // let newValues = values;//recently commented out
    // newValues.styledSelections = styledSelections;//recently commented out
    
    handleSetGlobal({styledSelections: styledSelections});
  }
  const handleSetCommentedSelections = (commentedSelections) => {
    // let newValues = values;//recently commented out
    // newValues.commentedSelections = commentedSelections;//recently commented out
    
    handleSetGlobal({commentedSelections: commentedSelections});
  }

  const getRange = (p, match, start, end) => {
    // let range = new Range();

    // let sum = 0;
    // let newStart = 0;
    // let newEnd = 0;
    // let newP;
    // for (const child of p.childNodes) {
    //   if(child.nodeType === 3){//3 for text node and 1 for element node and 2 for attribute node
    //     sum+=child.textContent.length;
    //   }
    //   if(child.nodeType === 1){
    //     sum+=child.innerText.length;
    //   }
    //   if(sum > start){
    //     if(child.nodeType === 3){
    //       newStart = child.textContent.indexOf(match);
    //     }
    //     if(child.nodeType === 1){
    //       newStart = child.innerText.indexOf(match);
    //     }
    //     newEnd = newStart + match.length;
    //     newP = child;
    //     break;
    //     //new start=subtract the diff(sum-start) from the current node's length
    //     //current node start=subtract current node's length from sum
    //   }
    // }
    // // console.log(newP.parentNode.firstChild.textContent);
    // // console.log(newStart);
    // // console.log(newEnd);
    // // console.log('---------------------------')
    // range.setStart(newP.parentNode.firstChild, newStart);
    // range.setEnd(newP.parentNode.firstChild, newEnd);
    // return range;
  }
  const getRange2 = (p, match, start, end) => {
    // let range = new Range();

    // let sum = 0;
    // let newStart = 0;
    // let newEnd = 0;
    // let newP;
    // for (const child of p.childNodes) {
    //   if(child.nodeType === 3){//3 for text node and 1 for element node and 2 for attribute node
    //     sum+=child.textContent.length;
    //   }
    //   if(child.nodeType === 1){
    //     sum+=child.innerText.length;
    //   }
    //   if(sum > start){
    //     if(child.nodeType === 3){
    //       newStart = child.textContent.indexOf(match);
    //     }
    //     if(child.nodeType === 1){
    //       newStart = child.innerText.indexOf(match);
    //     }
    //     newEnd = newStart + match.length;
    //     newP = child;
    //     break;
    //     //new start=subtract the diff(sum-start) from the current node's length
    //     //current node start=subtract current node's length from sum
    //   }
    // }
    // // console.log(newP.parentNode.firstChild.textContent);
    // // console.log(newStart);
    // // console.log(newEnd);
    // // console.log('---------------------------')
    // range.setStart(newP.parentNode.firstChild, newStart);
    // range.setEnd(newP.parentNode.firstChild, newEnd);
    // return newP;
  }

  const ContentTags = (start, end, offset, other) => {
    let ret = [];
    // for(let i=tagCP.length-1;i>-1;i--){
    //   if((tagCP[i].start + offset >= start + offset) && (tagCP[i].end + offset <= end + offset)) ret.push( {start: tagCP[i].start - start, end: tagCP[i].end - start} );
    // }
    for(let i=tagC.length-1;i>-1;i--){
      if((tagC[i].start + offset >= start + offset) && (tagC[i].end + offset <= end + offset)) ret.push( {start: tagC[i].start - start, end: tagC[i].end - start} );
    }
    for(let i=tagP.length-1;i>-1;i--){
      if((tagP[i].start + offset >= start + offset) && (tagP[i].end + offset <= end + offset)) ret.push( {start: tagP[i].start - start, end: tagP[i].end - start} );
    }
    
    return ret;
  }

  const getContentBetweenTagsCP = (content, tagC, tagP, other) => {
    let ret = "";
    if(content && tagC && tagP && content.length > 0 && tagC.length > 0 && tagP.length > 0){
      ret = content.slice(tagC[0].end, tagP[0].start);
    }
    return ret;
  }

  const ContentBreakDown = (criteria, resultType, nonGapsContentObj, start, end, offset, contentIndex, contentParent, contentMain) => {
    let ret = [];
    
    //accounting for tags within a sentence selected
    let offset2 = 0;
    let start2 = 0;
    let end2 = 0;
    // let details2 = contentParent.slice(start, end);
    let details2 = detailsOriginal.slice(start, end);
    
    // let tagCP = matchAllResult('', /(<c\d+>[\s*\n*]<p\d+>)|(<p\d+>)/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    let tagC = matchAllResult('', /<c\d+>/gm, 'exact', '', details2, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    let tagP = matchAllResult('', /<p\d+>/gm, 'exact', '', details2, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    // let tagP = formatTag(options.chapter, options.chapterParagraphs, options.chapterParagraphsTagLengths, options.chapterParagraphsNumbers, initials.content.toString(), '');

    // let tagCBD = matchAllResult('', /(<c\d+>.*\n*<p\d+>)|(<p\d+>)/gm, 'exact', '', details2, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g //this is what i used first
    let tagCBD = matchAllResult('', /(<c\d+>[\s*\n*]<p\d+>)|(<p\d+>)/gm, 'exact', '', details2, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    // let tagCBD = ContentTags(start, end, offset, '');
    let tag2;
    // tag2 = tagCBD;//first method
    if(criteria.toLowerCase() === ''){
      tag2 = [...tagC, ...tagP].sort(compareFn);//second method
      // tag2 = tag2.filter(v=>v.start >= start && v.end <= end);
      if(nonGapsContentObj.type !== 'tag'){
        if(tag2&&tag2.length !== 0){
          if(tag2.length === 1){
            if(resultType === 'less'){
              ret.push({ start: tag2[tag2.length-1].end + start, end: end, type: '' });
            }else{
              // ret.push({ start: tag2[tag2.length-1].end + start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              ret.push({ start: tag2[tag2.length-1].end + start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            }
          }
    
          for(let j=tag2.length-1;j>-1;j--){
    
            if(tag2.length > 1){
              if(j === tag2.length-1){
                if(resultType === 'less'){
                  ret.push({ start: tag2[tag2.length-1].end + start, end: end, type: '' });
                }else{
                  // ret.push({ start: tag2[tag2.length-1].end + start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                  ret.push({ start: tag2[tag2.length-1].end + start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                }
              }else{
                if(j === 0){
                  if(resultType === 'less'){
                    ret.push({ start: start, end: tag2[0].start + start, type: '' });
                  }else{
                    // ret.push({ start: start, end: tag2[0].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                    ret.push({ start: start, end: tag2[0].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                  }
                }
              }
            }
    
            //extract content between tags
            if(tag2[j+1]){
              if(resultType === 'less'){
                ret.push({ start: tag2[j].end + start, end: tag2[j+1].start + start, type: '' });
              }else{
                // ret.push({ start: tag2[j].end + start, end: tag2[j+1].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                ret.push({ start: tag2[j].end + start, end: tag2[j+1].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              }
            }
    
            //tags
            // offset2 = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details2.slice(0, tag2[j].start).length).offset;
            offset2 = offset;
            start2 = tag2[j].start;
            end2 = tag2[j].end;
            if(resultType === 'less'){
              ret.push({ start: start2 + start, end: end2 + start, type: 'tag' });
            }else{
              // ret.push({ start: start2 + start, end: end2 + start, type: nonGapsContentObj.type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start2 + start + offset, end: end2 + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              ret.push({ start: start2 + start, end: end2 + start, type: 'tag', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: tagColor, backgroundColor: null, borderBottomWidth: null, borderBottomStyle: null, textDecorationLine: null, textDecorationColor: null, fontSize: initials.isStyledTags?fsTag2:fsTag, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: null});
            }
    
          }
    
          if(tag2.length === 1){
            // console.log('--------------');
            // console.log(tag2[tag2.length-1].end);
            // console.log(start);
            // console.log(start2);
            if(resultType === 'less'){
              ret.push({ start: start, end: tag2[0].start + start, type: '' });
            }else{
              // ret.push({ start: start, end: tag2[0].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              ret.push({ start: start, end: tag2[0].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            }
          }
        }else{
          if(resultType === 'less'){
            ret.push({ start: start, end: end, type: '' });
          }else{
            // ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: end + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
          }
        }

      }else{
        // gapsSelected.push({ start: arrayObjGapsSelected[i].start + offset, end: arrayObjGapsSelected[i].end + offset, isGap: true, selected: false });
        if(resultType === 'less'){
          ret.push({ start: start, end: end, type: 'tag' });
        }else{
          // ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
          ret.push({ start: start, end: end, type: 'tag', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: end + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
        }
        // console.log('---------');
        // console.log(start);
        // console.log(end);
        // ret.push({ start: parseInt(contentObj.end)-offset, end: contentParent.length -1, style: { fontFamily: customFontFamily, color: contentObj.type==='tag'?colors.decor[6]:null, backgroundColor: contentObj.type==='tag'?null:isSelected(contentObj.end - 0, contentParent.length -1 + offset)?colors.secondary[17]:null, fontSize: contentObj.type==='tag'?fs:fs }, onPress: contentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: contentObj[i].end - 0, end: contentParent.length - 1 + offset, isGap: true, index: ret.length}, contentIndex)});
      }
      
    }else{
      if(criteria.toLowerCase() === 'matches' || criteria.toLowerCase() === 'others'){
        tag2 = obj;
        tag2 = tag2.filter(v=>v.start >= start && v.end <= end);
        // console.log(criteria + '---------------------------------ContentBreakDown');
        // console.log(tag2);
        // console.log(nonGapsContentObj);
        if(nonGapsContentObj.type !== 'tag'){
          if(tag2&&tag2.length !== 0){
            if(tag2.length === 1){
              if(resultType === 'less'){
                ret.push({ start: tag2[tag2.length-1].end, end: end, type: '' });
              }else{
                // ret.push({ start: tag2[tag2.length-1].end, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                ret.push({ start: tag2[tag2.length-1].end, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              }
            }
      
            for(let j=tag2.length-1;j>-1;j--){
      
              if(tag2.length > 1){
                if(j === tag2.length-1){
                  if(resultType === 'less'){
                    ret.push({ start: tag2[tag2.length-1].end, end: end, type: '' });
                  }else{
                    // ret.push({ start: tag2[tag2.length-1].end, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                    ret.push({ start: tag2[tag2.length-1].end, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                  }
                }else{
                  if(j === 0){
                    if(resultType === 'less'){
                      ret.push({ start: start, end: tag2[0].start, type: '' });
                    }else{
                      // ret.push({ start: start, end: tag2[0].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                      ret.push({ start: start, end: tag2[0].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                    }
                  }
                }
              }
      
              //extract content between matches
              if(tag2[j+1]){
                if(resultType === 'less'){
                  ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '' });
                }else{
                  // ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                  ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                }
              }
      
              // match
              // offset2 = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details2.slice(0, tag2[j].start).length).offset;
              offset2 = offset;
              start2 = tag2[j].start;
              end2 = tag2[j].end;
              if(resultType === 'less'){
                ret.push({ start: start2, end: end2, type: 'match' });
              }else{
                // ret.push({ start: start2, end: end2, type: nonGapsContentObj.type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start2 + start + offset, end: end2 + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                ret.push({ start: start2, end: end2, type: 'match', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset, {isStyledTags: false})?colors.secondary[11]:colors.secondary[11], borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start2 + start + offset, end: end2 + start + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              }
      
            }
      
            if(tag2.length === 1){
              // console.log('--------------');
              // console.log(tag2[tag2.length-1].end);
              // console.log(start);
              // console.log(start2);
              if(resultType === 'less'){
                ret.push({ start: start, end: tag2[0].start, type: '' });
              }else{
                // ret.push({ start: start, end: tag2[0].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                ret.push({ start: start, end: tag2[0].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              }
            }
          }else{
            if(resultType === 'less'){
              ret.push({ start: start, end: end, type: '' });
            }else{
              // ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: end + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            }
          }

        }else{
          // gapsSelected.push({ start: arrayObjGapsSelected[i].start + offset, end: arrayObjGapsSelected[i].end + offset, isGap: true, selected: false });
          if(resultType === 'less'){
            ret.push({ start: start, end: end, type: 'tag' });
          }else{
            // ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            ret.push({ start: start, end: end, type: 'tag', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: end + offset, isStyledTags: false, isGap: true, index: contentIndex + ret.length}, contentIndex)});
          }
          // console.log('---------');
          // console.log(start);
          // console.log(end);
          // ret.push({ start: parseInt(contentObj.end)-offset, end: contentParent.length -1, style: { fontFamily: customFontFamily, color: contentObj.type==='tag'?colors.decor[6]:null, backgroundColor: contentObj.type==='tag'?null:isSelected(contentObj.end - 0, contentParent.length -1 + offset)?colors.secondary[17]:null, fontSize: contentObj.type==='tag'?fs:fs }, onPress: contentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: contentObj[i].end - 0, end: contentParent.length - 1 + offset, isGap: true, index: ret.length}, contentIndex)});
        }
      }
    }
    // console.log(ret);

    // ret = ret.map(r=>{let temp = r.start; if(r.start>r.end){r.start = r.end; r.end = temp; if(r.start < 0){r.start = r.start*-1}; if(r.end < 0){r.end = r.end*-1}; }; return r;});
    // ret = ret.map(r=>{if(r.start < 0){r.start = r.start*-1}; if(r.end < 0){r.end = r.end*-1}; let temp = r.start; if(r.start>r.end){r.start = r.end; r.end = temp;}; return r;});

    // ret = ret.filter(r=>r.start<r.end);
    ret = ret.filter((item=>item.start!==item.end));
    return ret;
  }

  const ContentBreakDownNew = (criteria, resultType, nonGapsContentObj, start, end, offset, contentIndex, contentParent, contentMain) => {
    let ret = [];
    
    //accounting for tags within a sentence selected
    let offset2 = 0;
    let start2 = 0;
    let end2 = 0;
    let details2 = contentParent.slice(start, end);
    // let details2 = detailsOriginal.slice(start, end);

    // tagCP = matchAllResult('', /(<c\d+>[\s*\n*]<p\d+>)|(<p\d+>)/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    tagC = matchAllResult('', /<c\d+>/gm, 'exact', '', details2, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    tagP = matchAllResult('', /<p\d+>/gm, 'exact', '', details2, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    // tagP = formatTag(options.chapter, options.chapterParagraphs, options.chapterParagraphsTagLengths, options.chapterParagraphsNumbers, initials.content.toString(), '');

    // tagCBD = matchAllResult('', /(<c\d+>.*\n*<p\d+>)|(<p\d+>)/gm, 'exact', '', details2, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g //this is what i used first
    tagCBD = matchAllResult('', /(<c\d+>[\s*\n*]<p\d+>)|(<p\d+>)/gm, 'exact', '', details2, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    // tagCBD = ContentTags(start, end, offset, '');
    let tag2;
    // tag2 = tagCBD;//first method
    if(criteria.toLowerCase() === ''){
      tag2 = [...tagC, ...tagP].sort(compareFn);//second method
      // tag2 = tag2.filter(v=>v.start >= start && v.end <= end);
      if(tag2&&tag2.length !== 0 && nonGapsContentObj.type !== 'tag'){

        for(let j=0;j<tag2.length;j++){
          
          if(j === 0){// start of content to start of first tag
            if(resultType === 'less'){
              ret.push({ start: start, end: tag2[0].start, type: '' });
            }else{
              // ret.push({ start: start, end: tag2[0].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              ret.push({ start: start, end: tag2[0].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: tag2[0].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            }
          }

          if(tag2[j+1]){//extract content between tags
            if(resultType === 'less'){
              ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '' });
            }else{
              // ret.push({ start: tag2[j].end + start, end: tag2[j+1].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j].end + offset, end: tag2[j+1].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            }
          }else{// end of last tag to end of content j
            if(resultType === 'less'){
              ret.push({ start: tag2[j].end, end: end, type: '' });
            }else{
              // ret.push({ start: tag2[tag2.length-1].end + start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              ret.push({ start: tag2[j].end, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j].end + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            }
          }
          // if(tag2[j-1]){
          //   if(resultType === 'less'){
          //     ret.push({ start: tag2[j-1].end, end: tag2[j].start, type: '' });
          //   }else{
          //     // ret.push({ start: tag2[j].end + start, end: tag2[j+1].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
          //     ret.push({ start: tag2[j-1].end, end: tag2[j].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j-1].end + offset, end: tag2[j].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
          //   }
          // }

          //tags
          // offset2 = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details2.slice(0, tag2[j].start).length).offset;
          offset2 = offset;
          start2 = tag2[j].start;
          end2 = tag2[j].end;
          if(resultType === 'less'){
            ret.push({ start: start2, end: end2, type: 'tag' });
          }else{
            // ret.push({ start: start2 + start, end: end2 + start, type: nonGapsContentObj.type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fsBigger:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start2 + start + offset, end: end2 + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            ret.push({ start: start2, end: end2, type: 'tag', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fsBigger:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start2 + offset, end: end2 + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
          }
        }
  
      }else{
        // gapsSelected.push({ start: arrayObjGapsSelected[i].start + offset, end: arrayObjGapsSelected[i].end + offset, isGap: true, selected: false });
        if(resultType === 'less'){
          ret.push({ start: start, end: end, type: '' });
        }else{
          // ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
          ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
        }
        // console.log('---------');
        // console.log(start);
        // console.log(end);
        // ret.push({ start: parseInt(contentObj.end)-offset, end: contentParent.length -1, style: { fontFamily: customFontFamily, color: contentObj.type==='tag'?colors.decor[6]:null, backgroundColor: contentObj.type==='tag'?null:isSelected(contentObj.end - 0, contentParent.length -1 + offset)?colors.secondary[17]:null, fontSize: contentObj.type==='tag'?fs:fs }, onPress: contentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: contentObj[i].end - 0, end: contentParent.length - 1 + offset, isGap: true, index: ret.length}, contentIndex)});
      }
    }else{
      if(criteria.toLowerCase() === 'matches' || criteria.toLowerCase() === 'others'){
        tag2 = obj;
        tag2 = tag2.filter(v=>v.start >= start && v.end <= end);
        // console.log(criteria + '---------------------------------ContentBreakDown');
        // console.log(tag2);
        // console.log(nonGapsContentObj);
        if(tag2&&tag2.length !== 0 && nonGapsContentObj.type !== 'tag'){

          for(let j=0;j<tag2.length;j++){
            
            if(j === 0){// start of content to start of first match
              if(resultType === 'less'){
                ret.push({ start: start, end: tag2[0].start, type: '' });
              }else{
                // ret.push({ start: start, end: tag2[0].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: tag2[0].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                ret.push({ start: start, end: tag2[0].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: tag2[0].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              }
            }

            if(tag2[j+1]){//extract content between matches
              if(resultType === 'less'){
                ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '' });
              }else{
                // ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j].end + offset, end: tag2[j+1].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              }
            }else{// end of last match to end of content j
              if(resultType === 'less'){
                ret.push({ start: tag2[j].end, end: end, type: '' });
              }else{
                // ret.push({ start: tag2[tag2.length-1].end, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[tag2.length-1].end + start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[tag2.length-1].end + start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                ret.push({ start: tag2[j].end, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j].end + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              }
            }
            // if(tag2[j-1]){
            //   if(resultType === 'less'){
            //     ret.push({ start: tag2[j-1].end, end: tag2[j].start, type: '' });
            //   }else{
            //     // ret.push({ start: tag2[j].end + start, end: tag2[j+1].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            //     ret.push({ start: tag2[j-1].end, end: tag2[j].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j-1].end + offset, end: tag2[j].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            //   }
            // }
    
            // match
            // offset2 = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details2.slice(0, tag2[j].start).length).offset;
            offset2 = offset;
            start2 = tag2[j].start;
            end2 = tag2[j].end;
            if(resultType === 'less'){
              ret.push({ start: start2, end: end2, type: 'match' });
            }else{
              // ret.push({ start: start2, end: end2, type: nonGapsContentObj.type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + start + offset, end2 + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fsBigger:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start2 + start + offset, end: end2 + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              ret.push({ start: start2, end: end2, type: 'match', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?colors.secondary[11]:colors.secondary[11], borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fsBigger:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start2 + offset, end: end2 + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            }
          }
    
        }else{
          // gapsSelected.push({ start: arrayObjGapsSelected[i].start + offset, end: arrayObjGapsSelected[i].end + offset, isGap: true, selected: false });
          if(resultType === 'less'){
            ret.push({ start: start, end: end, type: '' });
          }else{
            // ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
          }
          // console.log('---------');
          // console.log(start);
          // console.log(end);
          // ret.push({ start: parseInt(contentObj.end)-offset, end: contentParent.length -1, style: { fontFamily: customFontFamily, color: contentObj.type==='tag'?colors.decor[6]:null, backgroundColor: contentObj.type==='tag'?null:isSelected(contentObj.end - 0, contentParent.length -1 + offset)?colors.secondary[17]:null, fontSize: contentObj.type==='tag'?fs:fs }, onPress: contentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: contentObj[i].end - 0, end: contentParent.length - 1 + offset, isGap: true, index: ret.length}, contentIndex)});
        }
      }else{
        if(criteria.toLowerCase() === 'selectedselections'){
          let arr = nonGapsContentObj;
          nonGapsContentObj = arr[contentIndex];
          if(arr[contentIndex - 1]){
            start = arr[contentIndex - 1].end;
          }else{
            start = 0;
          }
          end = nonGapsContentObj.start;

          tag2 = [...tagC, ...tagP].sort(compareFn);//second method
          // tag2 = tag2.filter(v=>v.start >= start && v.end <= end);
          if(tag2&&tag2.length !== 0 && nonGapsContentObj.type !== 'tag'){
    
            for(let j=0;j<tag2.length;j++){
              
              if(j === 0){// start of content to start of first tag
                if(resultType === 'less'){
                  if(ret.findIndex(v=>v.start===start && v.end===tag2[0].start) === -1) ret.push({ start: start, end: tag2[0].start, type: '' });
                }else{
                  if(ret.findIndex(v=>v.start===start && v.end===tag2[0].start) === -1) ret.push({ start: start, end: tag2[0].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, tag2[0].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: tag2[0].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                }
              }
    
              if(tag2[j+1]){//extract content between tags
                if(resultType === 'less'){
                  if(ret.findIndex(v=>v.start===tag2[j].end && v.end===tag2[j+1].start) === -1) ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '' });
                }else{
                  if(ret.findIndex(v=>v.start===tag2[j].end && v.end===tag2[j+1].start) === -1) ret.push({ start: tag2[j].end, end: tag2[j+1].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, tag2[j+1].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j].end + offset, end: tag2[j+1].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                }
              }else{// end of last tag to end of content j
                if(resultType === 'less'){
                  if(ret.findIndex(v=>v.start===tag2[j].end && v.end===end) === -1) ret.push({ start: tag2[j].end, end: end, type: '' });
                }else{
                  if(ret.findIndex(v=>v.start===tag2[j].end && v.end===end) === -1) ret.push({ start: tag2[j].end, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j].end + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
                }
              }
              // if(tag2[j-1]){
              //   if(resultType === 'less'){
              //     ret.push({ start: tag2[j-1].end, end: tag2[j].start, type: '' });
              //   }else{
              //     // ret.push({ start: tag2[j].end + start, end: tag2[j+1].start + start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j].end + start + offset, tag2[j+1].start + start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:handleSelectionChange2Other('', contentMain.toString(), {start: tag2[j].end + start + offset, end: tag2[j+1].start + start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              //     ret.push({ start: tag2[j-1].end, end: tag2[j].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(tag2[j-1].end + offset, tag2[j].start + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: tag2[j-1].end + offset, end: tag2[j].start + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              //   }
              // }
    
              //tags
              // offset2 = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details2.slice(0, tag2[j].start).length).offset;
              offset2 = offset;
              start2 = tag2[j].start;
              end2 = tag2[j].end;
              if(resultType === 'less'){
                if(ret.findIndex(v=>v.start===start2 && v.end===end2) === -1) ret.push({ start: start2, end: end2, type: 'tag' });
              }else{
                if(ret.findIndex(v=>v.start===start2 && v.end===end2) === -1) ret.push({ start: start2, end: end2, type: 'tag', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start2 + offset, end2 + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fsBigger:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start2 + offset, end: end2 + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
              }
            }
      
          }else{
            // gapsSelected.push({ start: arrayObjGapsSelected[i].start + offset, end: arrayObjGapsSelected[i].end + offset, isGap: true, selected: false });
            if(resultType === 'less'){
              if(ret.findIndex(v=>v.start===start && v.end===end) === -1) ret.push({ start: start, end: end, type: '' });
            }else{
              if(ret.findIndex(v=>v.start===start && v.end===end) === -1) ret.push({ start: start, end: end, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?bbw:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?bbs:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: nonGapsContentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: start + offset, end: end + offset, isGap: true, index: contentIndex + ret.length}, contentIndex)});
            }
            // console.log('---------');
            // console.log(start);
            // console.log(end);
            // ret.push({ start: parseInt(contentObj.end)-offset, end: contentParent.length -1, style: { fontFamily: customFontFamily, color: contentObj.type==='tag'?colors.decor[6]:null, backgroundColor: contentObj.type==='tag'?null:isSelected(contentObj.end - 0, contentParent.length -1 + offset)?colors.secondary[17]:null, fontSize: contentObj.type==='tag'?fs:fs }, onPress: contentObj.type==='tag'?null:(e)=>handleSelectionChange2Other(e, contentMain.toString(), {start: contentObj[i].end - 0, end: contentParent.length - 1 + offset, isGap: true, index: ret.length}, contentIndex)});
          }
        }
      }
    }
    // console.log(ret);

    // ret = ret.filter(r=>r.start<r.end);
    ret = ret.filter((item=>item.start!==item.end));
    // console.log(ret);
    return ret;
  }

  // scrollToIndexCordMain ={};
  // scrollToIndexCordMain2 =[];

  const isSelectedCallBack = (start, end, others) => {
    let offset = parseInt(item.chapters.split(',')[options.chapter]);
    if(others.isStyledTags === null || others.isStyledTags === false){
      // ### start of reduced by tags
      if(initials.isStyledTags){        
        let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
        for(let i=0;i<tagP.length;i++){// paragraph tag difference
          if(tagP[i].start < start - offset) diff = diff + 3;
        }
        start = start - diff;
        end = end - diff;
      }
      // ### end of reduced by tags
    }else{
      // if(others.isStyledTags === true){
      //   // ### start of reduced by tags
      //   if(!initials.isStyledTags){        
      //     let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
      //     for(let i=0;i<tagP.length;i++){// paragraph tag difference
      //       if(tagP[i].start < start - offset) diff = diff + 3;
      //     }
      //     start = start - diff;
      //     end = end - diff;
      //   }
      //   // ### end of reduced by tags
      // }
    }

    // if(start < 70) alert('isSelected: ');
    let ret = false;
    let filter = [];
    if(selected) filter = selected.filter(s=>s.start === start && s.end === end);
    // if(sObj.selected) filter = sObj.selected.filter(s=>s.start === start && s.end === end);
    // console.log(filter);
    if(filter.lenght !== 0 && filter[0]){
      ret = filter[0].selected;
      // console.log(start + ' - ' + end + ' - ' + ret);
    }
    
    if(ret){
    // console.log(ret + ' - ' + start + ' - ' + end + ' in isSelected function');
    }
    return ret;
  }

  const isSelected = (start, end, others) => {
    return isSelectedCallBack(start, end, others);
  }

  const overlapLocation = (what, to, type, proximityLimit, reducedNumber, other) => {
    reducedNumber = 0;
    let diff = [];
    let ret = [];
    let proximityCount = 0;
    let location = [];
    if(type === 'tag'){
      for(let i=to.length-1;i>-1;i--){
        if(what.start <= to[i].start && what.end > to[i].start){//overlap condition
          if(to[i].type === 'tag'){
            proximityCount = proximityCount + 1;
            // if(proximityCount <= proximityLimit){
              diff.push({start: to[i].start-reducedNumber, end: to[i].end-reducedNumber});
            // }else{
            //   ret = diff;
            //   diff = [];
            //   proximityCount = 0;
            // }
          }else{
            // ret = diff;
            // diff = [];
            // proximityCount = 0;
          }
        }else{
          // ret = diff;
          // diff = [];
          // proximityCount = 0;
        };
        // if(ret.length !== 0 && proximityCount === 0){
        //   location.push({location: i, tag: ret, proximityLimit: proximityLimit, parsedDirection: 'bottomUp'});//parsedDirection can also be topDown
        //   ret = [];
        // }
      }
      ret = diff;
      diff = [];
      proximityCount = 0;
      if(ret.length !== 0 && proximityCount === 0){
        location.push({location: 0, tag: ret, proximityLimit: proximityLimit, parsedDirection: 'bottomUp'});//parsedDirection can also be topDown
        ret = [];
      }
    };
    return location;
  }

  const selectedSelectionsCompute = (crit, styledSelections, commentedSelections, selectedSelections, tagCP, tagC, tagP, details, data) => {
    //------------------------------- selectedSelections-------------/
    //selectedSelections content breakdown by sentences

    nonGapsSelected = [];
    let offset = parseInt(data.chapters.split(',')[options.chapter]);
    let start;
    let end;
    let type = '';
    let selections;
    // if(formatting1){
    // if(rangesSelected2&&rangesSelected2.length===0){
      if(initials.useLineByLine){
        if(options.view.toLowerCase() === 'selected'){
          alert('useLineByLine lines.........: ' + scrollToIndexCordSelected2.length);
          selections = scrollToIndexCordSelected2;
        }else{
          if(options.view.toLowerCase() === 'matches'){
            alert('useLineByLine lines.........: ' + scrollToIndexCordMatches2.length);
            selections = scrollToIndexCordMatches2;
          }else{
            if(options.view.toLowerCase() === 'styled'){
              alert('useLineByLine lines.........: ' + unique(scrollToIndexCordStyled2, {}).length);
              selections = unique(scrollToIndexCordStyled2, {});
              alert(selections.filter((v, index) => index < 10).map(v=>initials.content.toString().slice(v.start, v.end)).join('? '));
            }else{
              if(options.view.toLowerCase() === 'commented'){
                alert('useLineByLine lines.........: ' + scrollToIndexCordCommented2.length);
                selections = scrollToIndexCordCommented2;
              }
            }
          }
        }

        for(let i=selections.length-1;i>-1;i--){
          // offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details.slice(0, selections[i].start).length).offset;
          offset = 0;
          start = selections[i].start;
          end = selections[i].end;
          type = 'gap';//this is gap but the other one is nongap

          // tag2 = [];
          // tag2 = matchAllResult('', /<p\d+>|<c\d+>/gm, 'exact', '', tag[i].match, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match tags
          // type = tag2&&tag2.length!==0?'tag':'';
          
          if(crit.title) selectedSelections.push(remote?{type: type, title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: {name: 'selected', backgroundColor: colors.decor[7], color: '#000000', fontSize: '', fontStyle: '', fontFamily: "", textDecoration: "", textTransform: "", comment: "", show: true, id: crit.highlighters?crit.highlighters.length:0}, id: selectedSelections?selectedSelections.length:0}:{type: type, title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: colors.decor[7], id: selectedSelections?selectedSelections.length:0});
        }

      }else{
        // selections = matchAllResult('', /^[A-Z\d][A-Z \d\W]*$/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match lines
        // selections = matchAllResult('', /^\s*$(?:\r\n?|\n)/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match lines
        // selections = matchAllResult('', /^[\s\n.]*$/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match lines 2
        // selections = matchAllResult('', /([\.]+)\s/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match sentence ending with period and space
        // selections = matchAllResult('', /(([\.|,]+)\s)|<p\d+>|<c\d+>/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match sentence ending with period or comma and space OR the tags which means ContentBreakDown may not occur due to these ending tags restricting overflow
        // selections = matchAllResult('', /(([\.|,]+)\s)|<c\d+>/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match sentence ending with period or comma and space OR the tags which means ContentBreakDown may not occur due to these ending tags restricting overflow
        // selections = matchAllResult('', /(.+[\n]*\.\s)/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
        
        // selections = matchAllResult('', /<p\d+>/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );
        selections = matchAllResult('', /(([\.|,|;]+)\s)/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match sentence ending with period or comma and space
        // selections = matchAllResult('', /(\s)/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match word ending with space
        for(let i=selections.length-1;i>-1;i--){
          // offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details.slice(0, selections[i].start).length).offset;
          start = selections[i].start;
          end = selections[i].end;
          type = 'nongap';

          // tag2 = [];
          // tag2 = matchAllResult('', /<p\d+>|<c\d+>/gm, 'exact', '', tag[i].match, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} ); //match tags
          // type = tag2&&tag2.length!==0?'tag':'';
          
          nonGapsSelected.push({ start: start + offset, end: end + offset, type: type, isGap: false, selected: false });
          if(crit.title) selectedSelections.push(remote?{type: type, title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: {name: 'selected', backgroundColor: colors.decor[7], color: '#000000', fontSize: '', fontStyle: '', fontFamily: "", textDecoration: "", textTransform: "", comment: "", show: true, id: crit.highlighters?crit.highlighters.length:0}, id: selectedSelections?selectedSelections.length:0}:{type: type, title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: colors.decor[7], id: selectedSelections?selectedSelections.length:0});
        }
      }

      // console.log('nonGaps');
      // console.log(nonGaps);
      // console.log('gapsBreakDown');
      // console.log(gapsBreakDown);
      // console.log('gapsLengthsBreakDown');
      // console.log(gapsLengthsBreakDown);
      // console.log(data.details.slice(parseInt(gapsBreakDown[114]), parseInt(gapsBreakDown[114]) + parseInt(gapsLengthsBreakDown[114])))
      
      // for(let i=chapterNonGaps.length-1;i>-1;i--){//pre-computed by server
      //   // offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details.slice(0, parseInt(nonGaps[i])).length).offset;
      //   start = parseInt(chapterNonGaps[i]);
      //   end = parseInt(chapterNonGaps[i]) + parseInt(chapterNonGapsLengths[i]);
      //   type = '';
        
      //   nonGapsSelected.push({ start: start, end: end, isGap: false, selected: false });
      //   if(crit.title) selectedSelections.push(remote?{type: type, title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start, end: end, highlighter: {name: 'selected', backgroundColor: colors.decor[7], color: '#000000', fontSize: '', fontStyle: '', fontFamily: "", textDecoration: "", textTransform: "", comment: "", show: true, id: crit.highlighters.length}, id: selectedSelections.length}:{type: type, title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start, end: end, highlighter: colors.decor[7], id: selectedSelections.length});
      // }

      // console.log(selectedSelections);
      // selectedSelections = [...selectedSelections, ...objTag];
      // selectedSelections = selectedSelections.sort(compareFn);
      // console.log(selectedSelections);
      selectedSelections = selectedSelections.sort(compareFn);
    // }

    // //reverse regex search
    // let arrayObjSelected = [];
    // let arrayObjGapsSelected = [];
    // for(let i=selectedSelections.length-1;i>-1;i--){
    //   offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, (parseInt(selectedSelections[i].start) - parseInt(chapters[options.chapter]))).offset;
    //   if(remote === false){
    //     arrayObjSelected.push({ start: parseInt(selectedSelections[i].start)-offset, end: parseInt(selectedSelections[i].end)-offset, style: { fontFamily: customFontFamily, color: selectedSelections[i].type==='tag'?colors.decor[6]:null, backgroundColor: selectedSelections[i].type==='tag'?null:selected[i]?colors.secondary[17]:null, fontSize: selectedSelections[i].type==='tag'?fs:fs }, onPress: selectedSelections[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), i), comment: selectedSelections[i].start })
    //   }else{
    //     arrayObjSelected.push({ start: parseInt(selectedSelections[i].start)-offset, end: parseInt(selectedSelections[i].end)-offset, style: { fontFamily: customFontFamily, color: selectedSelections[i].type==='tag'?colors.decor[6]:null, backgroundColor: selectedSelections[i].type==='tag'?null:selected[i]?colors.secondary[17]:null, fontSize: selectedSelections[i].type==='tag'?fs:fs }, onPress: selectedSelections[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), i), comment: selectedSelections[i].start})
    //   }
    //   if(i !== 0 && i !== (selectedSelections.length-1) && parseInt(selectedSelections[i].end) + 1 < parseInt(selectedSelections[i+1].start)) arrayObjGapsSelected.push({ start: parseInt(selectedSelections[i].end)-offset, end: parseInt(selectedSelections[i+1].start)-offset, style: { fontFamily: customFontFamily, color: selectedSelections[i].type==='tag'?colors.decor[6]:null, backgroundColor: selectedSelections[i].type==='tag'?null:selected[i]?colors.secondary[17]:null, fontSize: selectedSelections[i].type==='tag'?fs:fs }, onPress: selectedSelections[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), i)})
    //   if(i === 0 && parseInt(selectedSelections[i].start)-offset - 1 > 0) arrayObjGapsSelected.push({ start: 0, end: parseInt(selectedSelections[i].start) - offset, style: { fontFamily: customFontFamily, color: selectedSelections[i].type==='tag'?colors.decor[6]:null, backgroundColor: selectedSelections[i].type==='tag'?null:selected[i]?colors.secondary[17]:null, fontSize: selectedSelections[i].type==='tag'?fs:fs }, onPress: selectedSelections[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), i)})
    //   if(i === 0 && selectedSelections[i+1] && parseInt(selectedSelections[i].end) + 1 < parseInt(selectedSelections[i+1].start)) arrayObjGapsSelected.push({ start: parseInt(selectedSelections[i].end) - offset, end: parseInt(selectedSelections[i+1].start) - offset, style: { fontFamily: customFontFamily, color: selectedSelections[i].type==='tag'?colors.decor[6]:null, backgroundColor: selectedSelections[i].type==='tag'?null:selected[i]?colors.secondary[17]:null, fontSize: selectedSelections[i].type==='tag'?fs:fs }, onPress: selectedSelections[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), i)})// recently added
    //   if(i === (selectedSelections.length-1) && parseInt(selectedSelections[i].end) - offset + 1 < details.length -1) arrayObjGapsSelected.push({ start: parseInt(selectedSelections[i].end)-offset, end: details.length -1, style: { fontFamily: customFontFamily, color: selectedSelections[i].type==='tag'?colors.decor[6]:null, backgroundColor: selectedSelections[i].type==='tag'?null:selected[i]?colors.secondary[17]:null, fontSize: selectedSelections[i].type==='tag'?fs:fs }, onPress: selectedSelections[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), i)})
    //   if(i === (selectedSelections.length-1) && selectedSelections[i-1] && parseInt(selectedSelections[i-1].end) + 1 < parseInt(selectedSelections[i].start) && (parseInt(selectedSelections[i-1].end)) > (parseInt(selectedSelections[i].start))) arrayObjGapsSelected.push({ start: parseInt(selectedSelections[i-1].end) - offset, end: parseInt(selectedSelections[i].start) - offset, style: { fontFamily: customFontFamily, color: selectedSelections[i].type==='tag'?colors.decor[6]:null, backgroundColor: selectedSelections[i].type==='tag'?null:selected[i]?colors.secondary[17]:null, fontSize: selectedSelections[i].type==='tag'?fs:fs }, onPress: selectedSelections[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), i)})//recently added. expand to check duplicates
    // }
    // selectedSelections = arrayObjGapsSelected.sort(compareFn);
    // //reverse regex search -- end

    return selectedSelections;
  }

  const addTags = (crit, styledSelections, commentedSelections, selectedSelections, tagCP, tagC, tagP, details, data) => {
    //--------------------------------start of tag
    // alert(styledSelections.length + ' - ' + commentedSelections.length + ' - ' + crit.title);
    objTag = [];
    // let offset;
    let offset = parseInt(data.chapters.split(',')[options.chapter]);
    let start;
    let end;
    let shift;
    let tag = [];
    let tag2 = [];
    // if(!formatting1){
    // console.log(chapterParagraphs);
    // tag = chapterParagraphs;
    // for(let i=tag.length-1;i>-1;i--){
    //   // offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details.slice(parseInt(chapters[options.chapter]), parseInt(tag[i])).length).offset;
    //   offset = 0;
    //   start = parseInt(tag[i]);
    //   end = parseInt(tag[i]) + 4;
    //   if(crit.title) styledSelections.push(remote?{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: {name: 'tag', backgroundColor: colors.decor[7], color: '#000000', fontSize: '', fontStyle: '', fontFamily: "", textDecoration: "", textTransform: "", comment: "", show: true, id: crit.highlighters.length}, id: styledSelections.length}:{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: colors.decor[7], id: styledSelections.length});
    // }
    // tag = matchAllResult('', /<p\d+>/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    tag = tagP;
    if(tag){
    for(let i=tag.length-1;i>-1;i--){
      // offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details.slice(0, tag[i].start).length).offset;
      // offset = 0;
      // console.log(offset);
      start = tag[i].start;
      end = tag[i].end;
      shift = tag[i].shift;
      if(crit.title) objTag.push({match: 'tag', start: start, end: end, shift: shift, position: objTag.length, id: crit.id, title: crit.title, pageObj: '', chapterObj: '', paragraphObj: ''});
      if(crit.title){styledSelections.push(remote?{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: {name: 'tag', backgroundColor: colors.decor[7], color: '#000000', fontSize: '', fontStyle: '', fontFamily: "", textDecoration: "", textTransform: "", comment: "", show: true, id: crit.highlighters?crit.highlighters.length:0}, id: styledSelections?styledSelections.length:0}:{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: colors.decor[7], id: styledSelections?styledSelections.length:0});}else{alert('crit.title p does not exist')};
      if(crit.title) commentedSelections.push(remote?{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, comment: {comment: 'comment'}, id: commentedSelections?commentedSelections.length:0}:{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, comment: 'comment', id: commentedSelections?commentedSelections.length:0});
    }
    }
    // tag = matchAllResult('', /<c\d+>/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    tag = tagC;
    if(tag){
    for(let i=tag.length-1;i>-1;i--){
      // offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details.slice(0, tag[i].start).length).offset;
      // offset = 0;
      start = tag[i].start;
      end = tag[i].end;
      shift = tag[i].shift;
      if(crit.title) objTag.push({match: 'tag', start: start, end: end, shift: shift, position: objTag.length, id: crit.id, title: crit.title, pageObj: '', chapterObj: '', paragraphObj: ''});
      if(crit.title){styledSelections.push(remote?{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: {name: 'tag', backgroundColor: colors.decor[7], color: '#000000', fontSize: '', fontStyle: '', fontFamily: "", textDecoration: "", textTransform: "", comment: "", show: true, id: crit.highlighters?crit.highlighters.length:0}, id: styledSelections?styledSelections.length:0}:{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, highlighter: colors.decor[7], id: styledSelections?styledSelections.length:0});}else{alert('crit.title c does not exist')};
      if(crit.title) commentedSelections.push(remote?{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, comment: {comment: 'comment'}, id: commentedSelections?commentedSelections.length:0}:{type: 'tag', title: crit.title, chapter: options.chapter, paragraph: options.paragraph, start: start+offset, end: end+offset, comment: 'comment', id: commentedSelections?commentedSelections.length:0});
    }
    }
    // console.log(obj);
    // obj = [...obj, ...objTag];
    // obj = obj.sort(compareFn);
    // console.log(obj);
    styledSelections = styledSelections.sort(compareFn);
    commentedSelections = commentedSelections.sort(compareFn);
    // console.log(obj);
    // console.log(styledSelections);
    // console.log(commentedSelections);
    // }
    // console.log(objTag);

    selectedSelections = selectedSelectionsCompute(crit, styledSelections, commentedSelections, selectedSelections, tagCP, tagC, tagP, details, data);
    //--------------------------------end of tag
    return {styledSelections, commentedSelections, selectedSelections}
  }

  //************************ SELECTTEXT ******************** */  
  // Provide the content and styling
  const selectText = (data, crit, styledSelections, commentedSelections, others) => {//purposely for the search term
    initials.selectText.reason = others.reason;
    // alert('selectText: ' + options.from);
    // initials.selectText.from = others.from;
    // console.log('selectText run: ' + others.reason);
    // console.log(others);

    // // console.log(options);
    // if(others.reason.toLowerCase() === 'options.chapter'){
    //   alert('in selectText------------------ ' + others.reason + '  ' + options.chapter + ' CONTENT:\n' + crit.content);
    //   // console.log(crit.content);
    // }else{
    //   if(others.reason.toLowerCase() === 'ontextlayout'){
    //     alert('in selectText------------------ ' + others.reason + '  ' + options.chapter + ' CONTENT:\n' + crit.content);
    //     // console.log(crit.content);
    //   }else{
    //     if(others.reason.toLowerCase() === 'options.from'){
    //       alert('in selectText------------------ ' + others.reason + '  ' + options.chapter + ' CONTENT:\n' + crit.content);
    //       // console.log(crit.content);
    //     }else{
    //       alert('in selectText------------------ ' + others.reason + '  ' + options.chapter + ' CONTENT:\n' + crit.content);
    //       // console.log(crit.content);
    //     }
    //   }
    // }
    
    // if(options.view.toLowerCase() === 'selected'){
    //   alert('in selectText: ' + others.reason + ': ' + initials.content);
    //   // checkMeasurement({reason: 'options.view'});
    //   // sObj.displayContentChange = sObj.displayContentChange + 1;
    //   // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'selectText'});
    // }

    if(data){

      let details = data.details;//crit.content
      let chapters;
      let paragraphs;
      let chapterstaglengths;
      let paragraphstaglengths;
      let chapterParagraphs = [];
      let chapterParagraph =  -1;
      let chapterParagraphsTagLengths = [];
      let chapterParagraphsNumbers = [];
      let nonGaps;
      let nonGapsLengths;
      let gaps;
      let gapsLengths;
      let gapsBreakDown;
      let gapsLengthsBreakDown;
      let gapsBreakDownTypes;
      let chapterNonGaps = [];
      let chapterNonGapsLengths = [];
      let chapterGaps = [];
      let chapterGapsLengths = [];
      let chapterGapsBreakDown = [];
      let chapterGapsLengthsBreakDown = [];
      let chapterGapsBreakDownTypes = [];
      
      let matches;
      // let position = 0;
      chapters = data.chapters && data.chapters.split(',');
      paragraphs = data.paragraphs && data.paragraphs.split(',');
      chapterstaglengths = data.chapterstaglengths && data.chapterstaglengths.split(',');
      paragraphstaglengths = data.paragraphstaglengths && data.paragraphstaglengths.split(',');
      let chapt = parseInt(chapters[options.chapter]);
      
      nonGaps = data.nongaps && data.nongaps.split(',');
      nonGapsLengths = data.nongapslengths && data.nongapslengths.split(',');
      gaps = data.gaps && data.gaps.split(',');
      gapsLengths = data.gapslengths && data.gapslengths.split(',');
      gapsBreakDown = data.gapsbreakdown && data.gapsbreakdown.split(',');
      gapsLengthsBreakDown = data.gapslengthsbreakdown && data.gapslengthsbreakdown.split(',');
      gapsBreakDownTypes = data.gapsbreakdowntypes && data.gapsbreakdowntypes.split(',');
      // console.log(data.details.slice(parseInt(Gaps[1]), parseInt(Gaps[1]) + parseInt(GapsLengths[1])));
      
      // // console.log('selectText Midway');
      // // this is the culprit for slowing down the app
      // if(item.matches&&item.matches.length>0&&item.matches[0].matches.length>0){
      //   chapterParagraphs = paragraphs.filter((paragraph, index2) => ((paragraphs[index2+1] && index2+1 < paragraphs.length && item.matches&&item.matches.length>0&&item.matches[0].matches.length>0 && item.matches[0].matches.findIndex((match)=>paragraphs[index2+1] && index2+1 < paragraphs.length && match && parseInt(paragraphs[index2+1]) > match.start && parseInt(paragraph) < match.start) !== -1 ) && (chapters[options.chapter+1] && options.chapter+1 < chapters.length && chapters[options.chapter+1] && options.chapter+1 < chapters.length && paragraph && parseInt(chapters[options.chapter+1]) > parseInt(paragraph) && parseInt(chapters[options.chapter]) < parseInt(paragraph) )));
      //   // chapterNonGaps = nonGaps.filter((nongap, index2) => ((nonGaps[index2+1] && index2+1 < nonGaps.length && item.matches&&item.matches.length>0&&item.matches[0].matches.length>0 && item.matches[0].matches.findIndex((match)=>nonGaps[index2+1] && index2+1 < nonGaps.length && match && parseInt(nonGaps[index2+1]) > match.start && parseInt(nongap) < match.start) !== -1 ) && (chapters[options.chapter+1] && options.chapter+1 < chapters.length && chapters[options.chapter+1] && options.chapter+1 < chapters.length && nongap && parseInt(chapters[options.chapter+1]) > parseInt(nongap) && parseInt(chapters[options.chapter]) < parseInt(nongap) )));
      //   // chapterGaps = gaps.filter((gap, index2) => ((gaps[index2+1] && index2+1 < gaps.length && item.matches&&item.matches.length>0&&item.matches[0].matches.length>0 && item.matches[0].matches.findIndex((match)=>gaps[index2+1] && index2+1 < gaps.length && match && parseInt(gaps[index2+1]) > match.start && parseInt(gap) < match.start) !== -1 ) && (chapters[options.chapter+1] && options.chapter+1 < chapters.length && chapters[options.chapter+1] && options.chapter+1 < chapters.length && gap && parseInt(chapters[options.chapter+1]) > parseInt(gap) && parseInt(chapters[options.chapter]) < parseInt(gap) )));
      //   // chapterGapsBreakDown = gapsBreakDown.filter((gap, index2) => ((gapsBreakDown[index2+1] && index2+1 < gapsBreakDown.length && item.matches&&item.matches.length>0&&item.matches[0].matches.length>0 && item.matches[0].matches.findIndex((match)=>gapsBreakDown[index2+1] && index2+1 < gapsBreakDown.length && match && parseInt(gapsBreakDown[index2+1]) > match.start && parseInt(gap) < match.start) !== -1 ) && (chapters[options.chapter+1] && options.chapter+1 < chapters.length && chapters[options.chapter+1] && options.chapter+1 < chapters.length && gap && parseInt(chapters[options.chapter+1]) > parseInt(gap) && parseInt(chapters[options.chapter]) < parseInt(gap) )));
      // }else{
      //   chapterParagraphs = paragraphs.filter((paragraph, index2) => ((paragraphs[index2+1] && index2+1 < paragraphs.length ) && (chapters[options.chapter+1] && options.chapter+1 < chapters.length && chapters[options.chapter+1] && options.chapter+1 < chapters.length && paragraph && parseInt(chapters[options.chapter+1]) > parseInt(paragraph) && parseInt(chapters[options.chapter]) < parseInt(paragraph) )));
      //   // chapterNonGaps = nonGaps.filter((nongap, index2) => ((nonGaps[index2+1] && index2+1 < nonGaps.length ) && (chapters[options.chapter+1] && options.chapter+1 < chapters.length && chapters[options.chapter+1] && options.chapter+1 < chapters.length && nongap && parseInt(chapters[options.chapter+1]) > parseInt(nongap) && parseInt(chapters[options.chapter]) < parseInt(nongap) )));
      //   // chapterGaps = gaps.filter((gap, index2) => ((gaps[index2+1] && index2+1 < gaps.length ) && (chapters[options.chapter+1] && options.chapter+1 < chapters.length && chapters[options.chapter+1] && options.chapter+1 < chapters.length && gap && parseInt(chapters[options.chapter+1]) > parseInt(gap) && parseInt(chapters[options.chapter]) < parseInt(gap) )));
      //   // chapterGapsBreakDown = gapsBreakDown.filter((gap, index2) => ((gapsBreakDown[index2+1] && index2+1 < gapsBreakDown.length ) && (chapters[options.chapter+1] && options.chapter+1 < chapters.length && chapters[options.chapter+1] && options.chapter+1 < chapters.length && gap && parseInt(chapters[options.chapter+1]) > parseInt(gap) && parseInt(chapters[options.chapter]) < parseInt(gap) )));
      // }
      
      // options.chapterParagraphs = chapterParagraphs;
      // chapterParagraph = chapterParagraphs.findIndex(chapterparagraph => parseInt(chapterparagraph) === parseInt(paragraphs[options.paragraphIndex]));
      // options.chapterParagraph = chapterParagraph;
      // // culprit end

      //extracting chapter paragraphs tag lengths
      let k1 = paragraphs.findIndex(paragraph => parseInt(paragraph) === parseInt(chapterParagraphs[0]));
      let k2 = paragraphs.findIndex(paragraph => parseInt(paragraph) === parseInt(chapterParagraphs[chapterParagraphs.length-1]));
      for(let i = k1; i <= k2; i++){
        chapterParagraphsTagLengths.push(paragraphstaglengths[i]);
        chapterParagraphsNumbers.push(i+1);
      }
      options.chapterParagraphsTagLengths = chapterParagraphsTagLengths;
      options.chapterParagraphsNumbers = chapterParagraphsNumbers;

      // for(let i = 0; i < chapterNonGaps.length; i++){
      //   chapterNonGapsLengths.push(nonGapsLengths[nonGaps.findIndex(nongap => parseInt(nongap) === parseInt(chapterNonGaps[i]))]);
      // }
      // for(let i = 0; i < chapterGaps.length; i++){
      //   chapterGapsLengths.push(gapsLengths[gaps.findIndex(gap => parseInt(gap) === parseInt(chapterGaps[i]))]);
      // }
      // for(let i = 0; i < chapterGapsBreakDown.length; i++){
      //   chapterGapsLengthsBreakDown.push(gapsLengthsBreakDown[gapsBreakDown.findIndex(gap => parseInt(gap) === parseInt(chapterGapsBreakDown[i]))]);
      // }
      // for(let i = 0; i < chapterGapsBreakDown.length; i++){
      //   chapterGapsBreakDownTypes.push(gapsBreakDownTypes[gapsBreakDown.findIndex(gap => parseInt(gap) === parseInt(chapterGapsBreakDown[i]))]);
      // }
      
      if(options.chapter !== -1) {
        // // position = 0;
        // if(matches && matches.position !== -1) {
        //   //match position
        //   // position = matches.position;
        // };
        if(options.paragraph !== -1) {
          let chapterIndex = chapters.findIndex(chapter => !(parseInt(chapter) <= parseInt(paragraphs[options.paragraph + 1])));
          let paragraphIndex = paragraphs.findIndex(paragraph => !(parseInt(paragraph) <= parseInt(paragraphs[options.paragraph + 1])));
          
          //show paragraph method 1
          if(paragraphs[options.paragraph + 1]){
            if(chapters[options.chapter + 1] && parseInt(paragraphs[options.paragraph + 1]) > parseInt(chapters[options.chapter + 1]) ){
              details = details.slice(parseInt(paragraphs[options.paragraph]), parseInt(chapters[options.chapter + 1]));
            }else{
              details = details.slice(parseInt(paragraphs[options.paragraph]), parseInt(paragraphs[options.paragraph + 1]));
              // details = details.slice(parseInt(paragraphs[options.paragraph]), parseInt(paragraphs[options.paragraph + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) );
              // details = details.slice(parseInt(paragraphs[options.paragraph]), parseInt(paragraphs[options.paragraph + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) - parseInt(paragraphheadingsdiffadded[paragraphIndex]) );
            }
          }else{
            if(chapters[options.chapter + 1]){
              details = details.slice(parseInt(paragraphs[options.paragraph]), parseInt(chapters[options.chapter + 1]));
            }else{
              details = details.slice(parseInt(paragraphs[options.paragraph]), );
            }
          }

        }else{
          //show chapter
          // if(initials.isContentPartial){
          //   //show paragraph method 2// initials.dataCounter
          //   let paragraphIndex = (initials.dataCounter - 1);
          //   if(initials.isContentPartialIncrement){
          //     if(paragraphs[paragraphIndex + 1]){
          //       if(chapters[options.chapter + 1] && parseInt(paragraphs[paragraphIndex + 1]) > parseInt(chapters[options.chapter + 1]) ){
          //         if(initials.dataCounter === 1){
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(paragraphs[paragraphIndex + 1]));
          //         }else{
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(paragraphs[paragraphIndex + 1]));
          //         }
          //       }else{
          //         if(initials.dataCounter === 1){
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(paragraphs[paragraphIndex + 1]));
          //           // details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) );
          //           // details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) - parseInt(paragraphheadingsdiffadded[paragraphIndex]) );
          //         }else{
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(paragraphs[paragraphIndex + 1]));
          //           // details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) );
          //           // details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) - parseInt(paragraphheadingsdiffadded[paragraphIndex]) );
          //         }
          //       }
          //     }else{
          //       if(chapters[options.chapter + 1]){
          //         if(initials.dataCounter === 1){
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(paragraphs[paragraphIndex + 1]));
          //         }else{
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(paragraphs[paragraphIndex + 1]));
          //         }
          //       }else{
          //         if(initials.dataCounter === 1){
          //           details = details.slice(parseInt(chapters[options.chapter]), );
          //         }else{
          //           details = details.slice(parseInt(chapters[options.chapter]), );
          //         }
          //       }
          //     }

          //   }else{
          //     if(paragraphs[paragraphIndex + 1]){
          //       if(chapters[options.chapter + 1] && parseInt(paragraphs[paragraphIndex + 1]) > parseInt(chapters[options.chapter + 1]) ){
          //         if(initials.dataCounter === 1){
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(chapters[options.chapter + 1]));
          //         }else{
          //           details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(chapters[options.chapter + 1]));
          //         }
          //       }else{
          //         if(initials.dataCounter === 1){
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(paragraphs[paragraphIndex + 1]));
          //           // details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) );
          //           // details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) - parseInt(paragraphheadingsdiffadded[paragraphIndex]) );
          //         }else{
          //           details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]));
          //           // details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) );
          //           // details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(paragraphs[paragraphIndex + 1]) - parseInt(chapterheadingsdiffadded[chapterIndex]) - parseInt(paragraphheadingsdiffadded[paragraphIndex]) );
          //         }
          //       }
          //     }else{
          //       if(chapters[options.chapter + 1]){
          //         if(initials.dataCounter === 1){
          //           details = details.slice(parseInt(chapters[options.chapter]), parseInt(chapters[options.chapter + 1]));
          //         }else{
          //           details = details.slice(parseInt(paragraphs[paragraphIndex]), parseInt(chapters[options.chapter + 1]));
          //         }
          //       }else{
          //         if(initials.dataCounter === 1){
          //           details = details.slice(parseInt(chapters[options.chapter]), );
          //         }else{
          //           details = details.slice(parseInt(paragraphs[paragraphIndex]), );
          //         }
          //       }
          //     }

          //   }
          // }else{
            if(chapters[options.chapter + 1]){
              details = details.slice(parseInt(chapters[options.chapter]), parseInt(chapters[options.chapter + 1]));
            }else{
              details = details.slice(parseInt(chapters[options.chapter]), );
            }
          // }
        }
      }
      detailsOriginal = details;
      detailsReduced = details;
      // tagCP = matchAllResult('', /(<c\d+>[\s*\n*]<p\d+>)|(<p\d+>)/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
      tagC = matchAllResult('', /<c\d+>/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
      tagP = matchAllResult('', /<p\d+>/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
      // tagP = formatTag(options.chapter, options.chapterParagraphs, options.chapterParagraphsTagLengths, options.chapterParagraphsNumbers, initials.content.toString(), '');
      contentBetweenTagsCP = getContentBetweenTagsCP(details, tagC, tagP, {});
      contentBetweenTagsCP = '';
      // console.log('***********************************');
      // console.log(crit.commentedSelections);
      // console.log(tagP);
      // console.log(details);

      // linesPerPage = Math.floor(scrollToIndexCordMain.height / scrollToIndexCord.height);
      // charactersPerLine = Math.floor(scrollToIndexCordMain.width / scrollToIndexCord.width);
      let p = details;

      matches = (item.matches && item.matches.length>0) && item.matches[0].matches;
      // matches = (data.matches && data.matches.length>0) && data.matches[0].matches;
      matchesGlobal = matches;

      let termRegExp = new RegExp(termExp(crit.term, searchType), "gi");
      obj = [];
      if(data && crit.term.trim() !== '') obj = matchAllResult(crit.term, termRegExp, searchType, searchOffset, details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
      
      position = options.position;
      if(position === undefined || position === -1) {position = 0; options.position = 0;}
      
      scrollToIndex = position;

      if(p){
        if(options.view.toLowerCase() === 'selected'){
          if(others.reason.toLowerCase() === 'options.chapter'){
            alert('in selectText 2: ' + others.reason + ': ' + initials.content);
            // initials.content = details;
            // handleSetGlobal({ content: details });//was previously not here
            // setContent(details);
          }else{
            // initials.content = details;
            // handleSetGlobal({ content: details });//was previously not here
            // setContent(details);
          }
        }else{
        // // setContentReduced(detailsReduced);
        // // contentReduced = detailsReduced;
        
        // initials.content = details;
        // handleSetGlobal({ content: details });//was previously not here
        // setContent(details);
        // // initials.loading = false;
        // // setLoading(false);
        }

        // alert(remote?styledSelections.map(v=>v.highlighter.backgroundColor).join(', ').toString() + ' ********** ' + crit.styledSelections.map(v=>v.highlighter.backgroundColor).join(', ').toString():styledSelections.map(v=>v.highlighter).join(', ').toString() + ' ********** ' + crit.styledSelections.map(v=>v.highlighter).join(', ').toString());
        let styledSelectionsNew = crit.styledSelections.filter(v => v.title.toLowerCase() === crit.title.toLowerCase() && parseInt(v.chapter) === options.chapter);
        let commentedSelectionsNew = crit.commentedSelections.filter(v => v.title.toLowerCase() === crit.title.toLowerCase() && parseInt(v.chapter) === options.chapter);
        initials.textToSpeechGlobal = crit.textToSpeech.filter(v => v.title.toLowerCase() === crit.title.toLowerCase() && parseInt(v.chapter) === options.chapter);
        // styledSelections = crit.styledSelections?crit.styledSelections.filter(value => value.title.toLowerCase() === crit.title.toLowerCase() && value.chapter === options.chapter):[];
        // commentedSelections = crit.commentedSelections?crit.commentedSelections.filter(value => value.title.toLowerCase() === crit.title.toLowerCase() && value.chapter === options.chapter):[];
        // initials.textToSpeechGlobal = crit.textToSpeech?crit.textToSpeech.filter(value => value.title.toLowerCase() === crit.title.toLowerCase() && value.chapter === options.chapter):[];
        // styledSelections = styledSelections?styledSelections.filter(value => value.title.toLowerCase() === options.title.toLowerCase() && value.chapter === options.chapter):[];
        // commentedSelections = commentedSelections?commentedSelections.filter(value => value.title.toLowerCase() === options.title.toLowerCase() && value.chapter === options.chapter):[];
        // initials.textToSpeechGlobal = sObj.textToSpeech?sObj.textToSpeech.filter(value => value.title.toLowerCase() === options.title.toLowerCase() && value.chapter === options.chapter):[];
        
        // alert(remote?styledSelectionsNew.map(v=>v.highlighter.backgroundColor).join(', ').toString() + ' ********** ' + crit.styledSelections.map(v=>v.highlighter.backgroundColor).join(', ').toString():styledSelectionsNew.map(v=>v.highlighter).join(', ').toString() + ' ********** ' + crit.styledSelections.map(v=>v.highlighter).join(', ').toString());
        //--------------------------------start of tag
        selectedSelections = [];
        let r = addTags(crit, styledSelectionsNew, commentedSelectionsNew, selectedSelections, tagCP, tagC, tagP, details, data);
        //--------------------------------end of tag
        let s = remote?r.styledSelections.map(v=>v.highlighter.backgroundColor).join(', ').toString():r.styledSelections.map(v=>v.highlighter).join(', ').toString();
        // alert('* styledSelections after - after addTags: ' + s);
        
        initials.styledSelectionsGlobal = r.styledSelections;
        initials.commentedSelectionsGlobal = r.commentedSelections;
        initials.selectedSelectionsGlobal = r.selectedSelections;
        // alert(remote?initials.styledSelectionsGlobal.map(v=>v.highlighter.backgroundColor).join(', ').toString():initials.styledSelectionsGlobal.map(v=>v.highlighter).join(', ').toString());

        let arr;
        if(options.view.toLowerCase() === 'selected'){
          if(initials.isContentFlow){
            arr = scrollToIndexCordSelected2;
          }else{
            arr = scrollToIndexCordSelected;
          }
        }else{
          if(options.view.toLowerCase() === 'matches'){
            if(initials.isContentFlow){
              arr = scrollToIndexCordMatches2;
            }else{
              arr = scrollToIndexCordMatches;
            }
          }else{
            if(options.view.toLowerCase() === 'styled'){
              if(initials.isContentFlow){
                arr = scrollToIndexCordStyled2;
              }else{
                arr = scrollToIndexCordStyled;
              }
            }else{
              if(options.view.toLowerCase() === 'commented'){
                if(initials.isContentFlow){
                  arr = scrollToIndexCordCommented2;
                }else{
                  arr = scrollToIndexCordCommented;
                }
              }
            }
          }
        }

        // if(arr.length > 0 && arr.filter(v=>v.y !== 0 && v.chapter === options.chapter).length > 0){
        //   if(options.view.toLowerCase() === 'selected'){
        //     if(others.reason.toLowerCase() === 'options.chapter'){
        //       alert('in selectText 4: ' + others.reason + ': ' + initials.content);
              
        //     }else{
              
        //     }
        //   }else{
          
        //   }
        // }else{
          if(enableFormatting){
            // code for selected selection
            if(initials.rangesSelected2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter).length === 0){
            // if(0===0){
              // alert('selectText yooooo........ reason: ' + initials.selectText.reason + ' from: ' + initials.selectText.from);
              let arrayObjSelected =[];
              let arrayObjGapsSelected =[];
              // if(formatting1){
              // if(rangesSelected2&&rangesSelected2.length===0){
              // let arrayObjGapsSelected2 =[];//expanded to account for overlap with tags
              // if(!criteria.split('-')[0] || criteria.split('-')[0] === 'undefined' || criteria.split('-')[0] === ''){// do not run this section if there is a search term
              if(p){
                let offset;
                
                if(initials.useLineByLine){
                  for(let i=initials.selectedSelectionsGlobal.length-1;i>-1;i--){
                    // offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, (parseInt(initials.selectedSelectionsGlobal[i].start) - parseInt(chapters[options.chapter]))).offset;
                    offset = chapt;
                    if(remote === false){
                      arrayObjSelected.push({ start: parseInt(initials.selectedSelectionsGlobal[i].start), end: parseInt(initials.selectedSelectionsGlobal[i].end), type: initials.selectedSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?null:null, borderBottomWidth: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?bbw:null, borderBottomStyle: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?bbs:null, textDecorationLine: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?'underline':null, textDecorationColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?colors.primary[3]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: initials.selectedSelectionsGlobal[i].start + offset, end: initials.selectedSelectionsGlobal[i].end + offset, isStyledTags: false, isGap: false, index: arrayObjSelected.length, selected: selected[i]}, i) })
                    }else{
                      arrayObjSelected.push({ start: parseInt(initials.selectedSelectionsGlobal[i].start), end: parseInt(initials.selectedSelectionsGlobal[i].end), type: initials.selectedSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?null:null, borderBottomWidth: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?bbw:null, borderBottomStyle: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?bbs:null, textDecorationLine: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?'underline':null, textDecorationColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start, initials.selectedSelectionsGlobal[i].end, {isStyledTags: false})?colors.primary[3]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: initials.selectedSelectionsGlobal[i].start + offset, end: initials.selectedSelectionsGlobal[i].end + offset, isStyledTags: false, isGap: false, index: arrayObjSelected.length, selected: selected[i]}, i) })
                    }
                    // arrayObjGapsSelected.push(...ContentBreakDown('', '', initials.selectedSelectionsGlobal[i], parseInt(initials.selectedSelectionsGlobal[i].start), parseInt(initials.selectedSelectionsGlobal[i].end), offset, i, details, initials.content.toString()))
                  }
                  let overall;
                  if(arrayObjSelected.lenght>0 || arrayObjGapsSelected.length>0){
                    overall = [...arrayObjSelected, ...arrayObjGapsSelected].sort(compareFn);
                  }else{
                    //initialization
                    let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                    overall = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                    // if(!(rangesSelected[0]&&rangesSelected[0].type!=='initialize')) setRangesSelected([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                  }

                  //retrieve and include actual content
                  for(let i = 0; i < overall.length; i++){
                    // overall[i].id = i;
                    overall[i].view = 'Selected';
                    overall[i].viewUsed = '';
                    overall[i].id = item.id;
                    overall[i].name = item.name;
                    overall[i].title = item.title;
                    overall[i].category = item.category;
                    overall[i].chapter = options.chapter;
                    overall[i].dataCounter = initials.dataCounter;
                    overall[i].index = i;
                    overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                    overall[i].component = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>
                    overall[i].sentence1 = overall[i].sentence;//make a copy
                    overall[i].start1 = overall[i].start;//make a copy
                    overall[i].end1 = overall[i].end;//make a copy
                    overall[i].component1 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence1}</Text>
                    if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end; overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>}
                    if(overall[i].type !== 'tag'){
                      if(overall[i].type !== 'nongap'){
                        if(overall[i+1]){
                          if(overall[i+1].type !== 'tag'){
                            overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                            overall[i].start2 = overall[i].start;
                            overall[i].end2 = overall[i+1].end;
                            overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence2}</Text>
                            overall[i+1].sentence2 = '';
                          }
                        }
                      }
                    }else{
                      overall[i].sentence3 = '';
                      overall[i].start3 = overall[i].end;
                      overall[i].end3 = overall[i].end;
                      overall[i].component3 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence3}</Text>
                      overall[i].sentence4 = overall[i].sentence;
                      overall[i].start4 = overall[i].start;
                      overall[i].end4 = overall[i].end;
                      overall[i].component4 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence4}</Text>
                      for(let j = i; j < overall.length; j++){
                        if(overall[j+1]){
                          if(overall[j+1].type !== 'tag'){
                            overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                            overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                            overall[i].start3 = overall[i].end;
                            overall[i].end3 = overall[j+1].end;
                            overall[i].component3 = <Text>{overall[i].component3}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                            overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                            overall[i].start4 = overall[i].start;
                            overall[i].end4 = overall[j+1].end;
                            overall[i].component4 = <Text>{overall[i].component4}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                          }else{
                            break;
                          }
                        }
                      }
                    }
                  }
                  initials.rangesSelected2 = [...initials.rangesSelected2, ...overall];
                  rangesSelected2 = overall;
                  setRangesSelected(overall);

                }else{//!initials.useLineByLine
                  for(let i=initials.selectedSelectionsGlobal.length-1;i>-1;i--){
                    // offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, (parseInt(initials.selectedSelectionsGlobal[i].start) - parseInt(chapters[options.chapter]))).offset;
                    offset = chapt;
                    // offset = 0;//backgroundColor: colors.decor[6]
                    if(remote === false){
                      // arrayObjCommented.push({ start: parseInt(selectedSelections[i].start)-offset, end: parseInt(selectedSelections[i].end)-offset, style: { backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(JSON.parse(selectedSelections[i].comment).comment), comment: JSON.parse(selectedSelections[i].comment).comment })
                      // arrayObjCommented.push({ start: parseInt(selectedSelections[i].start)-offset, end: parseInt(selectedSelections[i].end)-offset, style: { backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(selectedSelections[i].comment.comment), comment: selectedSelections[i].comment.comment })
                      arrayObjSelected.push({ start: parseInt(initials.selectedSelectionsGlobal[i].start)-offset, end: parseInt(initials.selectedSelectionsGlobal[i].end)-offset, type: initials.selectedSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?null:null, borderBottomWidth: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?bbw:null, borderBottomStyle: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?bbs:null, textDecorationLine: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?'underline':null, textDecorationColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: initials.selectedSelectionsGlobal[i].start, end: initials.selectedSelectionsGlobal[i].end, isStyledTags: false, isGap: false, index: arrayObjSelected.length, selected: selected[i]}, i) })
                    }else{
                      arrayObjSelected.push({ start: parseInt(initials.selectedSelectionsGlobal[i].start)-offset, end: parseInt(initials.selectedSelectionsGlobal[i].end)-offset, type: initials.selectedSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?null:null, borderBottomWidth: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?bbw:null, borderBottomStyle: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?bbs:null, textDecorationLine: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?'underline':null, textDecorationColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].start - offset, initials.selectedSelectionsGlobal[i].end - offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: initials.selectedSelectionsGlobal[i].start, end: initials.selectedSelectionsGlobal[i].end, isStyledTags: false, isGap: false, index: arrayObjSelected.length, selected: selected[i]}, i) })
                    }
                    //previous color to the gaps was: color: '#e3e3e3', 
                    // if(i !== 0 && i !== (initials.selectedSelectionsGlobal.length-1) && parseInt(initials.selectedSelectionsGlobal[i].end) + 1 <= parseInt(initials.selectedSelectionsGlobal[i+1].start)) arrayObjGapsSelected.push({ start: parseInt(initials.selectedSelectionsGlobal[i].end)-offset, end: parseInt(initials.selectedSelectionsGlobal[i+1].start)-offset, style: { fontFamily: customFontFamily, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].end - 0, initials.selectedSelectionsGlobal[i+1].start - 0)?colors.secondary[17]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?fs:fs }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: initials.selectedSelectionsGlobal[i].end - 0, end: initials.selectedSelectionsGlobal[i+1].start - 0, isGap: true, index: arrayObjGapsSelected.length}, i)})
                    // if(i === 0 && parseInt(initials.selectedSelectionsGlobal[i].start)-offset - 1 >= 0) arrayObjGapsSelected.push({ start: 0, end: parseInt(initials.selectedSelectionsGlobal[i].start) - offset, style: { fontFamily: customFontFamily, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(offset, initials.selectedSelectionsGlobal[i].start - 0)?colors.secondary[17]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?fs:fs }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: offset, end: initials.selectedSelectionsGlobal[i].start - 0, isGap: true, index: arrayObjGapsSelected.length}, i)})
                    // if(i === 0 && initials.selectedSelectionsGlobal[i+1] && parseInt(initials.selectedSelectionsGlobal[i].end) + 1 <= parseInt(initials.selectedSelectionsGlobal[i+1].start)) arrayObjGapsSelected.push({ start: parseInt(initials.selectedSelectionsGlobal[i].end) - offset, end: parseInt(initials.selectedSelectionsGlobal[i+1].start) - offset, style: { fontFamily: customFontFamily, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].end - 0, initials.selectedSelectionsGlobal[i+1].start - 0)?colors.secondary[17]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?fs:fs }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: initials.selectedSelectionsGlobal[i].end - 0, end: initials.selectedSelectionsGlobal[i+1].start - 0, isGap: true, index: arrayObjGapsSelected.length}, i)})// recently added
                    // if(i === (initials.selectedSelectionsGlobal.length-1) && parseInt(initials.selectedSelectionsGlobal[i].end) - offset + 1 <= details.length -1) arrayObjGapsSelected.push({ start: parseInt(initials.selectedSelectionsGlobal[i].end)-offset, end: details.length -1, style: { fontFamily: customFontFamily, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i].end - 0, details.length -1 + offset)?colors.secondary[17]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?fs:fs }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: initials.selectedSelectionsGlobal[i].end - 0, end: details.length - 1 + offset, isGap: true, index: arrayObjGapsSelected.length}, i)})
                    // if(i === (initials.selectedSelectionsGlobal.length-1) && initials.selectedSelectionsGlobal[i-1] && parseInt(initials.selectedSelectionsGlobal[i-1].end) + 1 <= parseInt(initials.selectedSelectionsGlobal[i].start) && (parseInt(initials.selectedSelectionsGlobal[i-1].end)) > (parseInt(initials.selectedSelectionsGlobal[i].start))) arrayObjGapsSelected.push({ start: parseInt(initials.selectedSelectionsGlobal[i-1].end) - offset, end: parseInt(initials.selectedSelectionsGlobal[i].start) - offset, style: { fontFamily: customFontFamily, color: initials.selectedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.selectedSelectionsGlobal[i].type==='tag'?null:isSelected(initials.selectedSelectionsGlobal[i-1].end - 0, initials.selectedSelectionsGlobal[i].start - 0)?colors.secondary[17]:null, fontSize: initials.selectedSelectionsGlobal[i].type==='tag'?fs:fs }, onPress: initials.selectedSelectionsGlobal[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: initials.selectedSelectionsGlobal[i-1].end - 0, end: initials.selectedSelectionsGlobal[i].start - 0, isGap: true, index: arrayObjGapsSelected.length}, i)})//recently added. expand to check duplicates
                    
                    if(i !== 0 && i !== (initials.selectedSelectionsGlobal.length-1) && parseInt(initials.selectedSelectionsGlobal[i].end) + 1 <= parseInt(initials.selectedSelectionsGlobal[i+1].start)) arrayObjGapsSelected.push(...ContentBreakDown('', '', initials.selectedSelectionsGlobal[i], parseInt(initials.selectedSelectionsGlobal[i].end)-offset, parseInt(initials.selectedSelectionsGlobal[i+1].start)-offset, offset, i, details, initials.content.toString()))
                    if(i === 0 && parseInt(initials.selectedSelectionsGlobal[i].start)-offset - 1 >= 0) arrayObjGapsSelected.push(...ContentBreakDown('', '', initials.selectedSelectionsGlobal[i], 0, parseInt(initials.selectedSelectionsGlobal[i].start) - offset, offset, i, details, initials.content.toString()))
                    if(i === 0 && initials.selectedSelectionsGlobal[i+1] && parseInt(initials.selectedSelectionsGlobal[i].end) + 1 <= parseInt(initials.selectedSelectionsGlobal[i+1].start)) arrayObjGapsSelected.push(...ContentBreakDown('', '', initials.selectedSelectionsGlobal[i], parseInt(initials.selectedSelectionsGlobal[i].end) - offset, parseInt(initials.selectedSelectionsGlobal[i+1].start) - offset, offset, i, details, initials.content.toString()))// recently added
                    if(i === (initials.selectedSelectionsGlobal.length-1) && parseInt(initials.selectedSelectionsGlobal[i].end) - offset + 1 <= details.length -1) arrayObjGapsSelected.push(...ContentBreakDown('', '', initials.selectedSelectionsGlobal[i], parseInt(initials.selectedSelectionsGlobal[i].end)-offset, details.length -1, offset, i, details, initials.content.toString()))
                    if(i === (initials.selectedSelectionsGlobal.length-1) && initials.selectedSelectionsGlobal[i-1] && parseInt(initials.selectedSelectionsGlobal[i-1].end) + 1 <= parseInt(initials.selectedSelectionsGlobal[i].start) && (parseInt(initials.selectedSelectionsGlobal[i-1].end)) > (parseInt(initials.selectedSelectionsGlobal[i].start))) arrayObjGapsSelected.push(...ContentBreakDown('', '', initials.selectedSelectionsGlobal[i], parseInt(initials.selectedSelectionsGlobal[i-1].end) - offset, parseInt(initials.selectedSelectionsGlobal[i].start) - offset, offset, i, details, initials.content.toString()))//recently added. expand to check duplicates

                    // arrayObjGapsSelected.push(...ContentBreakDown('selectedselections', '', initials.selectedSelectionsGlobal, 0, parseInt(initials.selectedSelectionsGlobal[i].start) - offset, offset, i, details, initials.content.toString()));// this was arbitrary
                    
                    
                  }

                  // function filterUniqueObjects(value, index, self) {
                  //   return (
                  //     self.findIndex(
                  //       // Modify this function as you desire. You may want to calculate uniqueness depending only on specific fields, not all
                  //       (obj) => obj.start === value.start && obj.end === value.end
                  //     ) === index
                  //   );
                  // };
                  // // arrayObjGapsSelected = Array.from(new Set(arrayObjGapsSelected));
                  // arrayObjGapsSelected = arrayObjGapsSelected.filter(filterUniqueObjects);
                  // console.log('arrayObjGapsSelected');
                  // console.log(arrayObjGapsSelected);
                  // alert('************* selectText selectedSelections ************');

                  // let gaps = [];
                  // gaps = arrayObjGapsSelected.sort(compareFn);
                  // console.log(gaps);
                  // for(let j=0;j<gaps.length;j++){
                  //   console.log(j+' ------------------------------');
                  //   console.log(gaps[j]);
                  //   console.log(details.slice(gaps[j].start, gaps[j].end));
                  // }

                  // console.log(arrayObjGapsSelected);
                  // for(let i=arrayObjGapsSelected.length-1; i>=0; i--){
                  //   console.log(arrayObjGapsSelected[i]);
                  //   console.log(details.slice(arrayObjGapsSelected[i].start, arrayObjGapsSelected[i].end));
                  // }

                  gapsSelected = [];
                  // for(let i=chapterGapsBreakDown.length-1;i>-1;i--){//pre-computed by server
                  //   // offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details.slice(0, parseInt(nonGaps[i])).length).offset;
                  //   start = parseInt(chapterGapsBreakDown[i]);
                  //   end = parseInt(chapterGapsBreakDown[i]) + parseInt(chapterGapsLengthsBreakDown[i]);
                  //   type = '';
                    
                  //   gapsSelected.push({ start: start, end: end, isGap: true, selected: false });
                  //   if(sObj.title) arrayObjGapsSelected.push({ start: parseInt(chapterGapsBreakDown[i].start) - offset, end: parseInt(chapterGapsBreakDown[i].start) - offset, style: { fontFamily: customFontFamily, color: chapterGapsBreakDownTypes[i]==='tag'?colors.decor[6]:null, backgroundColor: chapterGapsBreakDownTypes[i]==='tag'?null:isSelected(offset, parseInt(chapterGapsBreakDown[i].start) - offset)?colors.secondary[17]:null, fontSize: chapterGapsBreakDownTypes[i]==='tag'?fs:fs }, onPress: chapterGapsBreakDownTypes[i]==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: offset, end: parseInt(chapterGapsBreakDown[i].start) - offset, isGap: true, index: arrayObjGapsSelected.length}, i)});
                  //   // if(sObj.title) selectedSelections.push(remote?{type: type, title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: start, end: end, highlighter: {name: 'selected', backgroundColor: colors.decor[7], color: '#000000', fontSize: '', fontStyle: '', fontFamily: "", textDecoration: "", textTransform: "", comment: "", show: true, id: sObj.highlighters.length}, id: selectedSelections.length}:{type: type, title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: start, end: end, highlighter: colors.decor[7], id: selectedSelections.length});
                  // }
                  // console.log(arrayObjGapsSelected);
                  for(let i=0; i < arrayObjGapsSelected.length; i++){
                    // arrayObjGapsSelected[i].onPress = ()=>handleSelectionChange2Other('', initials.content.toString(), arrayObjGapsSelected.length-1 - k);
                    // let offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, (parseInt(arrayObjGapsSelected[i].start) - parseInt(chapters[options.chapter]))).offset;
                    let offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, parseInt(arrayObjGapsSelected[i].start)).offset;//exclusive of offset
                    // let offset = chapt;
                    gapsSelected.push({ start: arrayObjGapsSelected[i].start + offset, end: arrayObjGapsSelected[i].end + offset, isGap: true, selected: false });
                  }
                  // if(selected && selected.length === 0){
                  //   let s = [...nonGapsSelected, ...gapsSelected].sort(compareFn);
                  //   selected = s;
                  //   // setSelected(s);
                  //   handleSetGlobal({selected: s});
                  // }
                  let overall;
                  if(arrayObjSelected.lenght>0 || arrayObjGapsSelected.length>0){
                    overall = [...arrayObjSelected, ...arrayObjGapsSelected].sort(compareFn);
                  }else{
                    //initialization
                    let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                    overall = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                    // if(!(rangesSelected[0]&&rangesSelected[0].type!=='initialize')) setRangesSelected([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                  }

                  // // ### start of reduced by tags
                  // if(initials.isStyledTags){
                  //   let tagCounter = -1;
                  //   for(let k=0;k<overall.length;k++){
                  //     // if(overall[k].isStyledTags && overall[k].isStyledTags.toString().toLowerCase() !== 'true'){
                      
                  //     if(overall[k].type !== 'tag'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagP.length;i++){// paragraph tag difference
                  //         if(tagP[i].start < parseInt(overall[k].start)) diff = diff + 3;
                  //       }
                  //       if(!overall[k].shift){
                  //         overall[k].start = parseInt(overall[k].start) - diff;
                  //         overall[k].end = parseInt(overall[k].end) - diff;
                  //         overall[k].shift = diff;
                  //       }
                  //     }else{
                  //       tagCounter = tagCounter + 1;
                  //       if(!overall[k].shift){
                  //         if(tagCounter === 0){
                  //         overall[k].start = parseInt(overall[k].start) - tagCounter*3;//the last -3 is to compensate for the chapter
                  //         overall[k].end = parseInt(overall[k].end) - (tagCounter+1)*3;//the last -3 is to compensate for the chapter
                  //         overall[k].shift = (tagCounter+1)*3;//the last -3 is to compensate for the chapter
                  //         }else{
                  //         overall[k].start = parseInt(overall[k].start) - tagCounter*3;//the last -3 is to compensate for the chapter
                  //         overall[k].end = parseInt(overall[k].end) - (tagCounter+1)*3;//the last -3 is to compensate for the chapter
                  //         overall[k].shift = (tagCounter+1)*3;//the last -3 is to compensate for the chapter
                  //         }
                  //       }
                  //     }
                  //   }

                  //   // // for(let i=0;i<tagCP.length;i++){
                  //   // //   tagCP[i].end = tagCP[i].end - 3;//recheck. should be similar to the others
                  //   // // }
                  //   // // for(let i=0;i<tagC.length;i++){
                  //   // //   tagC[i].end = tagC[i].end - i*3;
                  //   // //   tagC[i].end = tagC[i].end - (i+1)*3;
                  //   // //   tagC[i].shift = (i+1)*3;
                  //   // // }
                  //   // for(let i=0;i<tagP.length;i++){
                  //   //   tagP[i].start = tagP[i].start - i*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagP[i].end = tagP[i].end - (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagP[i].shift = (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   // }
                    
                  //   // let newRegExp = new RegExp("(<c\\d*>[\\s*\\n*]<p\\d*>)|<p\\d*>", "gm");
                  //   let newRegExp = new RegExp("<c\\d*>|<p\\d*>", "gm");
                  //   // let newRegExp = new RegExp("<p\\d*>", "gm");
                  //   detailsReduced = details.replace(newRegExp, (match, offset, string) => {
                  //     return match.slice(2,match.length-1);
                  //   });
                  //   // details = detailsReduced;

                  //   let tagPCopy = tagP;
                  //   // for(let i=0;i<tagPCopy.length;i++){
                  //   //   tagPCopy[i].start = tagPCopy[i].start - i*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagPCopy[i].end = tagPCopy[i].end - (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagPCopy[i].shift = (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   // }
                  //   // console.log('-----------tagPCopy------------- ' + chapt);
                  //   // console.log(tagPCopy);
                  //   // console.log(initials.styledSelectionsGlobal);
                  //   for(let k=0;k<initials.styledSelectionsGlobal.length;k++){
                  //     if(initials.styledSelectionsGlobal[k].isStyledTags !== undefined && initials.styledSelectionsGlobal[k].isStyledTags.toString().toLowerCase() === 'false'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //         if(tagPCopy[i].start < parseInt(initials.styledSelectionsGlobal[k].start) - chapt) diff = diff + 3;
                  //       }
                  //       if(!initials.styledSelectionsGlobal[k].shift){
                  //       initials.styledSelectionsGlobal[k].start = parseInt(initials.styledSelectionsGlobal[k].start) - diff;
                  //       initials.styledSelectionsGlobal[k].end = parseInt(initials.styledSelectionsGlobal[k].end) - diff;
                  //       initials.styledSelectionsGlobal[k].shift = diff;
                  //       initials.styledSelectionsGlobal[k].isStyledTags = true;
                  //       }
                  //     }
                  //   }
                  //   // console.log(initials.styledSelectionsGlobal);
                  //   for(let k=0;k<initials.commentedSelectionsGlobal.length;k++){
                  //     if(initials.commentedSelectionsGlobal[k].isStyledTags !== undefined && initials.commentedSelectionsGlobal[k].isStyledTags.toString().toLowerCase() === 'false'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //         if(tagPCopy[i].start < parseInt(initials.commentedSelectionsGlobal[k].start) - chapt) diff = diff + 3;
                  //       }
                  //       if(!initials.commentedSelectionsGlobal[k].shift){
                  //       initials.commentedSelectionsGlobal[k].start = parseInt(initials.commentedSelectionsGlobal[k].start) - diff;
                  //       initials.commentedSelectionsGlobal[k].end = parseInt(initials.commentedSelectionsGlobal[k].end) - diff;
                  //       initials.commentedSelectionsGlobal[k].shift = diff;
                  //       initials.commentedSelectionsGlobal[k].isStyledTags = true;
                  //       }
                  //     }
                  //   }
                  //   for(let k=0;k<initials.textToSpeechGlobal.length;k++){
                  //     if(initials.textToSpeechGlobal[k].isStyledTags !== undefined && initials.textToSpeechGlobal[k].isStyledTags.toString().toLowerCase() === 'false'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //         if(tagPCopy[i].start < parseInt(initials.textToSpeechGlobal[k].start) - chapt) diff = diff + 3;
                  //       }
                  //       if(!initials.textToSpeechGlobal[k].shift){
                  //       initials.textToSpeechGlobal[k].start = parseInt(initials.textToSpeechGlobal[k].start) - diff;
                  //       initials.textToSpeechGlobal[k].end = parseInt(initials.textToSpeechGlobal[k].end) - diff;
                  //       initials.textToSpeechGlobal[k].shift = diff;
                  //       initials.textToSpeechGlobal[k].isStyledTags = true;
                  //       }
                  //     }
                  //   }
                  // }else{
                  //   let tagPCopy = tagP;
                  //   // for(let i=0;i<tagPCopy.length;i++){
                  //   //   tagPCopy[i].start = tagPCopy[i].start - i*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagPCopy[i].end = tagPCopy[i].end - (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagPCopy[i].shift = (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   // }

                  //   for(let k=0;k<initials.styledSelectionsGlobal.length;k++){
                  //     if(initials.styledSelectionsGlobal[k].isStyledTags !== undefined && initials.styledSelectionsGlobal[k].isStyledTags.toString().toLowerCase() === 'true'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //         if(tagPCopy[i].start < parseInt(initials.styledSelectionsGlobal[k].start) - chapt) diff = diff + 3;
                  //       }
                  //       if(!initials.styledSelectionsGlobal[k].shift){
                  //         if(initials.styledSelectionsGlobal[k].type !== 'tag'){
                  //       initials.styledSelectionsGlobal[k].start = parseInt(initials.styledSelectionsGlobal[k].start) + diff;
                  //       initials.styledSelectionsGlobal[k].end = parseInt(initials.styledSelectionsGlobal[k].end) + diff;
                  //       initials.styledSelectionsGlobal[k].shift = diff;
                  //       initials.styledSelectionsGlobal[k].isStyledTags = false;
                  //         }
                  //       }
                  //     }
                  //   }
                  //   for(let k=0;k<initials.commentedSelectionsGlobal.length;k++){
                  //     if(initials.commentedSelectionsGlobal[k].isStyledTags !== undefined && initials.commentedSelectionsGlobal[k].isStyledTags.toString().toLowerCase() === 'true'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //         if(tagPCopy[i].start < parseInt(initials.commentedSelectionsGlobal[k].start) - chapt) diff = diff + 3;
                  //       }
                  //       if(!initials.commentedSelectionsGlobal[k].shift){
                  //         if(initials.commentedSelectionsGlobal[k].type !== 'tag'){
                  //       initials.commentedSelectionsGlobal[k].start = parseInt(initials.commentedSelectionsGlobal[k].start) + diff;
                  //       initials.commentedSelectionsGlobal[k].end = parseInt(initials.commentedSelectionsGlobal[k].end) + diff;
                  //       initials.commentedSelectionsGlobal[k].shift = diff;
                  //       initials.commentedSelectionsGlobal[k].isStyledTags = false;
                  //         }
                  //       }
                  //     }
                  //   }
                  //   for(let k=0;k<initials.textToSpeechGlobal.length;k++){
                  //     if(initials.textToSpeechGlobal[k].isStyledTags !== undefined && initials.textToSpeechGlobal[k].isStyledTags.toString().toLowerCase() === 'true'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //         if(tagPCopy[i].start < parseInt(initials.textToSpeechGlobal[k].start) - chapt) diff = diff + 3;
                  //       }
                  //       if(!initials.textToSpeechGlobal[k].shift){
                  //         if(initials.textToSpeechGlobal[k].type !== 'tag'){
                  //       initials.textToSpeechGlobal[k].start = parseInt(initials.textToSpeechGlobal[k].start) + diff;
                  //       initials.textToSpeechGlobal[k].end = parseInt(initials.textToSpeechGlobal[k].end) + diff;
                  //       initials.textToSpeechGlobal[k].shift = diff;
                  //       initials.textToSpeechGlobal[k].isStyledTags = false;
                  //         }
                  //       }
                  //     }
                  //   }
                  // }
                  // // ### end of reduced by tags

                  //retrieve and include actual content
                  for(let i = 0; i < overall.length; i++){
                    // overall[i].id = i;
                    overall[i].view = 'Selected';
                    overall[i].viewUsed = '';
                    overall[i].id = item.id;
                    overall[i].name = item.name;
                    overall[i].title = item.title;
                    overall[i].category = item.category;
                    overall[i].chapter = options.chapter;
                    overall[i].dataCounter = initials.dataCounter;
                    overall[i].index = i;
                    overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                    overall[i].component = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>
                    overall[i].sentence1 = overall[i].sentence;//make a copy
                    overall[i].start1 = overall[i].start;//make a copy
                    overall[i].end1 = overall[i].end;//make a copy
                    overall[i].component1 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence1}</Text>
                    if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end; overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>}
                    if(overall[i].type !== 'tag'){
                      if(overall[i].type !== 'nongap'){
                        if(overall[i+1]){
                          if(overall[i+1].type !== 'tag'){
                            overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                            overall[i].start2 = overall[i].start;
                            overall[i].end2 = overall[i+1].end;
                            overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence2}</Text>
                            overall[i+1].sentence2 = '';
                          }
                        }
                      }
                    }else{
                      overall[i].sentence3 = '';
                      overall[i].start3 = overall[i].end;
                      overall[i].end3 = overall[i].end;
                      overall[i].component3 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence3}</Text>
                      overall[i].sentence4 = overall[i].sentence;
                      overall[i].start4 = overall[i].start;
                      overall[i].end4 = overall[i].end;
                      overall[i].component4 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence4}</Text>
                      for(let j = i; j < overall.length; j++){
                        if(overall[j+1]){
                          if(overall[j+1].type !== 'tag'){
                            overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                            overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                            overall[i].start3 = overall[i].end;
                            overall[i].end3 = overall[j+1].end;
                            overall[i].component3 = <Text>{overall[i].component3}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                            overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                            overall[i].start4 = overall[i].start;
                            overall[i].end4 = overall[j+1].end;
                            overall[i].component4 = <Text>{overall[i].component4}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                          }else{
                            break;
                          }
                        }
                      }
                    }
                  }
                  initials.rangesSelected2 = [...initials.rangesSelected2, ...overall];
                  rangesSelected2 = overall;
                  setRangesSelected(overall);
                }
                
                // console.log(sObj);
                // for(let i=0; i < sObj.selected.length; i++){
                //   console.log(sObj.selected[i]);
                //   console.log(details.slice(sObj.selected[i].start-offset, sObj.selected[i].end-offset));
                // }
                // selectedSelectionsGapsGlobal = arrayObjGapsSelected.sort(compareFn);
                // console.log('comparing');
                // console.log(selected);
                // console.log(arrayObjSelected);
                // console.log(arrayObjGapsSelected);
                // console.log(overall);
                // console.log(rangesSelected2);
              }
              // console.log(rangesSelected);
              // }
              // }
            }else{
              // alert('selectText yeeeeeeee reason: ' + initials.selectText.reason + ' from: ' + initials.selectText.from);
              rangesSelected2 = initials.rangesSelected2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter);
              setRangesSelected(rangesSelected2);
              // sObj.displayContentChange = sObj.displayContentChange + 1;
              // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'selectText'});
            }
            // initials.content = details;
            // handleSetGlobal({ content: details });//was previously not here
            // setContent(details);
            // // initials.loading = false;
            // // setLoading(false);
            
            // if(!formatting1){
              //code for matches styling
              if(initials.useSelectionForAll){
                if(enableFormatting){
                  let offset;
                  offset = chapt;
                  let arrayObj =[];
                  let arrayObjGaps =[];
                  // console.log(rangesSelected2);
                  // first method
                  for(let k=rangesSelected2.length-1;k>-1;k--){
                    arrayObjGaps.push(...ContentBreakDown('matches', '', rangesSelected2[k], parseInt(rangesSelected2[k].start), parseInt(rangesSelected2[k].end), offset, k, details, initials.content.toString()))
                  }
                  let overall;
                  if(arrayObj.lenght>0 || arrayObjGaps.length>0){
                    overall = [...arrayObj, ...arrayObjGaps].sort(compareFn);

                    // //selected
                    // selected = [];
                    // for(let k = 0; k < overall.length; k++){
                    //   selected.push({start: overall[k].start + offset, end: overall[k].end + offset, isGap: true, selected: false});
                    // }
                  }else{
                    //initialization
                    let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                    overall = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                    // if(!(rangesMatched[0]&&rangesMatched[0].type!=='initialize')) setRangesMatched([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                  }
                  // // rangesMatched2 = rangesSelected2;
                  // // setRangesMatched(rangesSelected2);
                  // // console.log(rangesMatched2);
                  
                  // // second method same as below specifically for matches
                  // for(let i=obj.length-1;i>-1;i--){
                  //   // onPress: obj[i].type==='tag'?null:(e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: obj[i].start, end: obj[i].end, isGap: null, index: arrayObj.length, selected: selected[i]}, i)
                  //   arrayObj.push({start: obj[i].start, end: obj[i].end, type: 'match', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: obj[i].match==='tag'?tagColor:nonTagColor, backgroundColor: obj[i].match==='tag'?null:colors.secondary[11], fontSize: obj[i].match==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing}, onPress: obj[i].match==='tag'?null:(e)=>{handleTouchIndex(e, {index: i, start: obj[i].start, end: obj[i].end, isStyledTags: false})/*handleSelectionChange2Other(e, initials.content.toString(), {start: obj[i].start, end: obj[i].end, isStyledTags: false, isGap: null, index: i, selected: false}, i)*/ }})
                  //   //previous color to the gaps was: color: '#e3e3e3', 
                  //   if(i !== 0 && i !== (obj.length-1) && obj[i].end + 1 <= obj[i+1].start) arrayObjGaps.push({ start: obj[i].end, end: obj[i+1].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: obj[i].match==='tag'?null:(e)=>{handleTouchIndex(e, {index: i, start: obj[i].start, end: obj[i].end, isStyledTags: false})/*handleSelectionChange2Other(e, initials.content.toString(), {start: obj[i].start, end: obj[i].end, isStyledTags: false, isGap: null, index: i + arrayObjGaps.length, selected: false}, i)*/ }})
                  //   if(i === 0 && obj[i].start - 1 >= 0) arrayObjGaps.push({ start: 0, end: obj[i].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: obj[i].match==='tag'?null:(e)=>{handleTouchIndex(e, {index: i, start: obj[i].start, end: obj[i].end, isStyledTags: false})/*handleSelectionChange2Other(e, initials.content.toString(), {start: obj[i].start, end: obj[i].end, isStyledTags: false, isGap: null, index: i + arrayObjGaps.length, selected: false}, i)*/ }})
                  //   if(i === 0 && obj[i+1] && obj[i].end + 1 <= obj[i+1].start) arrayObjGaps.push({ start: obj[i].end, end: obj[i+1].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: obj[i].match==='tag'?null:(e)=>{handleTouchIndex(e, {index: i, start: obj[i].start, end: obj[i].end, isStyledTags: false})/*handleTouchIndex(e, {index: i, start: obj.start, end: obj.end})/*handleSelectionChange2Other(e, initials.content.toString(), {start: obj[i].start, end: obj[i].end, isStyledTags: false, isGap: null, index: i + arrayObjGaps.length, selected: false}, i)*/ }})//recently added
                  //   if(i === (obj.length-1) && obj[i].end + 1 <= details.length -1) arrayObjGaps.push({ start: obj[i].end, end: details.length -1, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: obj[i].match==='tag'?null:(e)=>{handleTouchIndex(e, {index: i, start: obj[i].start, end: obj[i].end, isStyledTags: false})/*handleSelectionChange2Other(e, initials.content.toString(), {start: obj[i].start, end: obj[i].end, isStyledTags: false, isGap: null, index: i + arrayObjGaps.length, selected: false}, i)*/ }})
                  //   if(i === (obj.length-1) && obj[i-1] && obj[i-1].end + 1 <= obj[i].start && (obj[i-1].end) > (obj[i].start)) arrayObjGaps.push({ start: obj[i-1].end, end: obj[i].start, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: obj[i].match==='tag'?null:(e)=>{handleTouchIndex(e, {index: i, start: obj[i].start, end: obj[i].end, isStyledTags: false})/*handleSelectionChange2Other(e, initials.content.toString(), {start: obj[i].start, end: obj[i].end, isStyledTags: false, isGap: null, index: i + arrayObjGaps.length, selected: false}, i)*/ }})//recently added

                  //   // if(i !== 0 && i !== (commentedSelectionsGlobal.length-1) && parseInt(commentedSelectionsGlobal[i].end) + 1 <= parseInt(commentedSelectionsGlobal[i+1].start)) arrayObjGapsCommented.push({ start: parseInt(commentedSelectionsGlobal[i].end)-offset, end: parseInt(commentedSelectionsGlobal[i+1].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  //   // if(i === 0 && parseInt(commentedSelectionsGlobal[i].start)-offset - 1 >= 0) arrayObjGapsCommented.push({ start: 0, end: parseInt(commentedSelectionsGlobal[i].start) - offset, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  //   // if(i === 0 && parseInt(commentedSelectionsGlobal[i].end) + 1 <= parseInt(commentedSelectionsGlobal[i+1].start)) arrayObjGapsCommented.push({ start: parseInt(commentedSelectionsGlobal[i].end) - offset, end: parseInt(commentedSelectionsGlobal[i+1].start) - offset, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})// recently added
                  //   // if(i === (commentedSelectionsGlobal.length-1) && parseInt(commentedSelectionsGlobal[i].end) - offset + 1 <= details.length -1) arrayObjGapsCommented.push({ start: parseInt(commentedSelectionsGlobal[i].end)-offset, end: details.length -1, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  //   // if(i === (commentedSelectionsGlobal.length-1) && parseInt(commentedSelectionsGlobal[i-1].end) + 1 <= parseInt(commentedSelectionsGlobal[i].start) && (parseInt(commentedSelectionsGlobal[i-1].end)) > (parseInt(commentedSelectionsGlobal[i].start))) arrayObjGapsCommented.push({ start: parseInt(commentedSelectionsGlobal[i-1].end) - offset, end: parseInt(commentedSelectionsGlobal[i].start) - offset, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})//recently added. expand to check duplicates
                  // }

                  // let arrayObjGapsCBD = [];
                  // for(let i=arrayObjGaps.length-1;i>-1;i--){
                  //   arrayObjGapsCBD.push(...ContentBreakDown('', '', arrayObjGaps[i], arrayObjGaps[i].start, arrayObjGaps[i].end, offset, i, details, initials.content.toString()));
                  // }
                  // arrayObjGaps = arrayObjGapsCBD;

                  // // console.log('---------------------arrayObjGaps--------');
                  // // console.log(arrayObjGaps);

                  // let overall;
                  // if(arrayObj.lenght>0 || arrayObjGaps.length>0){
                  //   overall = [...arrayObj, ...arrayObjGaps].sort(compareFn);
                  // }else{
                  //   //initialization
                  //   let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                  //   overall = [...ContentBreakDown('matches', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                  //   // rangesMatched2 = [{start: 0, end: details.toString().length, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: obj[i].match==='tag'?tagColor:nonTagColor, backgroundColor: obj[i].match==='tag'?null:colors.secondary[11], fontSize: obj[i].match==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing}, onPress: obj[i].match==='tag'?null:(e)=>{handleTouchIndex(e, {index: i, start: obj[i].start, end: obj[i].end})/*handleSelectionChange2Other(e, initials.content.toString(), {start: obj[i].start, end: obj[i].end, isGap: null, index: i, selected: false}, i)*/ } }];
                  //   // if(!(rangesMatched[0]&&rangesMatched[0].type!=='initialize')) setRangesMatched([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                  // }

                  // // ### start of reduced by tags
                  // if(initials.isStyledTags){
                  //   let tagCounter = -1;
                  //   for(let k=0;k<overall.length;k++){
                  //     // if(overall[k].isStyledTags && overall[k].isStyledTags.toString().toLowerCase() !== 'true'){
                      
                  //     if(overall[k].type !== 'tag'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagP.length;i++){// paragraph tag difference
                  //         if(tagP[i].start < parseInt(overall[k].start)) diff = diff + 3;
                  //       }
                  //       if(!overall[k].shift){
                  //         overall[k].start = parseInt(overall[k].start) - diff;
                  //         overall[k].end = parseInt(overall[k].end) - diff;
                  //         overall[k].shift = diff;
                  //       }
                  //     }else{
                  //       tagCounter = tagCounter + 1;
                  //       if(!overall[k].shift){
                  //         if(tagCounter === 0){
                  //         overall[k].start = parseInt(overall[k].start) - tagCounter*3;//the last -3 is to compensate for the chapter
                  //         overall[k].end = parseInt(overall[k].end) - (tagCounter+1)*3;//the last -3 is to compensate for the chapter
                  //         overall[k].shift = (tagCounter+1)*3;//the last -3 is to compensate for the chapter
                  //         }else{
                  //         overall[k].start = parseInt(overall[k].start) - tagCounter*3;//the last -3 is to compensate for the chapter
                  //         overall[k].end = parseInt(overall[k].end) - (tagCounter+1)*3;//the last -3 is to compensate for the chapter
                  //         overall[k].shift = (tagCounter+1)*3;//the last -3 is to compensate for the chapter
                  //         }
                  //       }
                  //     }
                  //   }

                  //   // // for(let i=0;i<tagCP.length;i++){
                  //   // //   tagCP[i].end = tagCP[i].end - 3;//recheck. should be similar to the others
                  //   // // }
                  //   // // for(let i=0;i<tagC.length;i++){
                  //   // //   tagC[i].end = tagC[i].end - i*3;
                  //   // //   tagC[i].end = tagC[i].end - (i+1)*3;
                  //   // //   tagC[i].shift = (i+1)*3;
                  //   // // }
                  //   // for(let i=0;i<tagP.length;i++){
                  //   //   tagP[i].start = tagP[i].start - i*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagP[i].end = tagP[i].end - (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagP[i].shift = (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   // }

                  //   for(let k=0;k<obj.length;k++){
                  //     // if(obj[k].isStyledTags && obj[k].isStyledTags.toString().toLowerCase() !== 'true'){
                      
                  //     if(obj[k].type !== 'tag'){
                  //       let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //       for(let i=0;i<tagP.length;i++){// paragraph tag difference
                  //         if(tagP[i].start < parseInt(obj[k].start)) diff = diff + 3;
                  //       }
                  //       if(!obj[k].shift){
                  //         obj[k].start = parseInt(obj[k].start) - diff;
                  //         obj[k].end = parseInt(obj[k].end) - diff;
                  //         obj[k].shift = diff;
                  //       }
                  //     }
                  //   }

                  // }else{
                  //   // let tagPCopy = tagP;
                  //   // for(let i=0;i<tagPCopy.length;i++){
                  //   //   tagPCopy[i].start = tagPCopy[i].start - i*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagPCopy[i].end = tagPCopy[i].end - (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   //   tagPCopy[i].shift = (i+1)*3 - 3;//the last -3 is to compensate for the chapter
                  //   // }

                  //   // for(let k=0;k<crit.styledSelections.length;k++){
                  //   //   if(crit.styledSelections[k].isStyledTags && crit.styledSelections[k].isStyledTags.toString().toLowerCase() === 'true'){
                  //   //     let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //   //     for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //   //       if(tagPCopy[i].start < parseInt(crit.styledSelections[k].start) - chapt) diff = diff + 3;
                  //   //     }
                  //   //     if(!crit.styledSelections[k].shift){
                  //   //     crit.styledSelections[k].start = parseInt(crit.styledSelections[k].start) + diff;
                  //   //     crit.styledSelections[k].end = parseInt(crit.styledSelections[k].end) + diff;
                  //   //     crit.styledSelections[k].shift = diff;
                  //   //     }
                  //   //   }
                  //   // }
                  //   // for(let k=0;k<crit.commentedSelections.length;k++){
                  //   //   if(crit.commentedSelections[k].isStyledTags && crit.commentedSelections[k].isStyledTags.toString().toLowerCase() === 'true'){
                  //   //     let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //   //     for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //   //       if(tagPCopy[i].start < parseInt(crit.commentedSelections[k].start) - chapt) diff = diff + 3;
                  //   //     }
                  //   //     if(!crit.commentedSelections[k].shift){
                  //   //     crit.commentedSelections[k].start = parseInt(crit.commentedSelections[k].start) + diff;
                  //   //     crit.commentedSelections[k].end = parseInt(crit.commentedSelections[k].end) + diff;
                  //   //     crit.commentedSelections[k].shift = diff;
                  //   //     }
                  //   //   }
                  //   // }
                  //   // for(let k=0;k<crit.textToSpeech.length;k++){
                  //   //   if(crit.textToSpeech[k].isStyledTags && crit.textToSpeech[k].isStyledTags.toString().toLowerCase() === 'true'){
                  //   //     let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
                  //   //     for(let i=0;i<tagPCopy.length;i++){// paragraph tag difference
                  //   //       if(tagPCopy[i].start < parseInt(crit.textToSpeech[k].start) - chapt) diff = diff + 3;
                  //   //     }
                  //   //     if(!crit.textToSpeech[k].shift){
                  //   //     crit.textToSpeech[k].start = parseInt(crit.textToSpeech[k].start) + diff;
                  //   //     crit.textToSpeech[k].end = parseInt(crit.textToSpeech[k].end) + diff;
                  //   //     crit.textToSpeech[k].shift = diff;
                  //   //     }
                  //   //   }
                  //   // }
                  // }
                  // // ### end of reduced by tags
                  
                  // // overall = overall.map(r=>{let temp = r.start; if(r.start>r.end){r.start = r.end; r.end = temp; if(r.start < 0){r.start = r.start*-1}; if(r.end < 0){r.end = r.end*-1}; }; return r;});
                  // overall = overall.map(r=>{if(r.start < 0){r.start = r.start*-1}; if(r.end < 0){r.end = r.end*-1}; let temp = r.start; if(r.start>r.end){r.start = r.end; r.end = temp;}; return r;});

                  //retrieve and include actual content
                  // for(let i = 0; i < overall.length; i++){
                  // //  overall[i].id = i;
                  //   overall[i].view = 'Matches';
                  //   overall[i].viewUsed = '';
                  //   overall[i].id = item.id;
                  //   overall[i].name = item.name;
                  //   overall[i].title = item.title;
                  //   overall[i].category = item.category;
                  //   overall[i].chapter = options.chapter;
                  //   overall[i].dataCounter = initials.dataCounter;
                  //   overall[i].index = i;
                  //   overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                  //   overall[i].sentence1 = overall[i].sentence;//make a copy
                  //   overall[i].start1 = overall[i].start;//make a copy
                  //   overall[i].end1 = overall[i].end;//make a copy
                  //   if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end;}
                  //   if(!overall[i].sentence3){overall[i].sentence3 = overall[i].sentence; overall[i].start3 = overall[i].start; overall[i].end3 = overall[i].end;}
                  //   if(!overall[i].sentence4){overall[i].sentence4 = overall[i].sentence; overall[i].start4 = overall[i].start; overall[i].end4 = overall[i].end;}
                  // }

                  for(let i = 0; i < overall.length; i++){
                    // overall[i].id = i;
                    overall[i].view = 'Matches';
                    overall[i].viewUsed = '';
                    overall[i].id = item.id;
                    overall[i].name = item.name;
                    overall[i].title = item.title;
                    overall[i].category = item.category;
                    overall[i].chapter = options.chapter;
                    overall[i].dataCounter = initials.dataCounter;
                    overall[i].index = i;
                    overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                    overall[i].component = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>
                    overall[i].sentence1 = overall[i].sentence;//make a copy
                    overall[i].start1 = overall[i].start;//make a copy
                    overall[i].end1 = overall[i].end;//make a copy
                    overall[i].component1 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence1}</Text>
                    if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end; overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>}
                    if(overall[i].type !== 'tag'){
                      if(overall[i].type !== 'match'){
                        if(overall[i].type !== 'nongap'){
                          if(overall[i+1]){
                            if(overall[i+1].type !== 'tag'){
                              if(overall[i+1].type !== 'match'){
                                overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                                overall[i].start2 = overall[i].start;
                                overall[i].end2 = overall[i+1].end;
                                overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence2}</Text>
                                overall[i+1].sentence2 = '';
                              }
                            }
                          }
                        }
                      }
                    }else{
                      overall[i].sentence3 = '';
                      overall[i].start3 = overall[i].end;
                      overall[i].end3 = overall[i].end;
                      overall[i].component3 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence3}</Text>
                      overall[i].sentence4 = overall[i].sentence;
                      overall[i].start4 = overall[i].start;
                      overall[i].end4 = overall[i].end;
                      overall[i].component4 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence4}</Text>
                      for(let j = i; j < overall.length; j++){
                        if(overall[j+1]){
                          if(overall[j+1].type !== 'tag'){
                            overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                            overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                            overall[i].start3 = overall[i].end;
                            overall[i].end3 = overall[j+1].end;
                            overall[i].component3 = <Text>{overall[i].component3}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                            overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                            overall[i].start4 = overall[i].start;
                            overall[i].end4 = overall[j+1].end;
                            overall[i].component4 = <Text>{overall[i].component4}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                          }else{
                            break;
                          }
                        }
                      }
                    }
                  }

                  // for(let i = 0; i < overall.length; i++){
                  // //  overall[i].id = i;
                  //   overall[i].view = 'Matches';
                  //   overall[i].viewUsed = '';
                  //   overall[i].id = item.id;
                  //   overall[i].name = item.name;
                  //   overall[i].title = item.title;
                  //   overall[i].category = item.category;
                  //   overall[i].chapter = options.chapter;
                  //   overall[i].dataCounter = initials.dataCounter;
                  //   overall[i].index = i;
                  //   overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                  //   overall[i].sentence1 = overall[i].sentence;//make a copy
                  //   overall[i].start1 = overall[i].start;//make a copy
                  //   overall[i].end1 = overall[i].end;//make a copy
                  //   if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end;}
                  //   if(overall[i].type !== 'tag'){
                  //     if(overall[i].type !== 'match'){
                  //       if(overall[i].type !== 'nongap'){
                  //         if(overall[i+1]){
                  //           if(overall[i+1].type !== 'tag'){
                  //             if(overall[i+1].type !== 'match'){
                  //             overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                  //             overall[i].start2 = overall[i].start;
                  //             overall[i].end2 = overall[i+1].end;
                  //             overall[i+1].sentence2 = '';
                  //             }
                  //           }
                  //         }
                  //       }
                  //     }
                  //   }else{
                  //     overall[i].sentence3 = '';
                  //     overall[i].start3 = overall[i].end;
                  //     overall[i].end3 = overall[i].end;
                  //     overall[i].sentence4 = overall[i].sentence;
                  //     overall[i].start4 = overall[i].start;
                  //     overall[i].end4 = overall[i].end;
                  //     for(let j = i; j < overall.length; j++){
                  //       if(overall[j+1]){
                  //         if(overall[j+1].type !== 'tag'){
                  //           overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                  //           overall[i].start3 = overall[i].end;
                  //           overall[i].end3 = overall[j+1].end;
                  //           overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                  //           overall[i].start4 = overall[i].start;
                  //           overall[i].end4 = overall[j+1].end;
                  //           overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                  //         }else{
                  //           break;
                  //         }
                  //       }
                  //     }
                  //   }
                  // }

                  // console.log('-------------rangesMatched2----------------');
                  // console.log(overall);
                  initials.rangesMatched2 = overall;
                  rangesMatched2 = overall;
                  setRangesMatched(overall);

                }else{
                  
                }
              }else{// !initials.useSelectionForAll
                if(enableFormatting){
                  let arrayObj =[];
                  let arrayObjGaps =[];
                  for(let i=obj.length-1;i>-1;i--){
                    // let range = new Range();
                    // range.setStart(data.details, obj[i].start);
                    // range.setEnd(data.details, obj[i].end);
                    // // console.log(range.toString());
                    // styleSelected(range, {backgroundColor: '#f1f41f'}, {});
                    arrayObj.push({start: obj[i].start, end: obj[i].end, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: obj[i].match==='tag'?tagColor:nonTagColor, backgroundColor: obj[i].match==='tag'?null:colors.secondary[11], fontSize: obj[i].match==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                    //previous color to the gaps was: color: '#e3e3e3', 
                    if(i !== 0 && i !== (obj.length-1) && obj[i].end + 1 <= obj[i+1].start) arrayObjGaps.push({ start: obj[i].end, end: obj[i+1].start, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                    if(i === 0 && obj[i].start - 1 >= 0) arrayObjGaps.push({ start: 0, end: obj[i].start, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                    if(i === 0 && obj[i+1] && obj[i].end + 1 <= obj[i+1].start) arrayObjGaps.push({ start: obj[i].end, end: obj[i+1].start, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})//recently added
                    if(i === (obj.length-1) && obj[i].end + 1 <= details.length -1) arrayObjGaps.push({ start: obj[i].end, end: details.length -1, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                    if(i === (obj.length-1) && obj[i-1] && obj[i-1].end + 1 <= obj[i].start && (obj[i-1].end) > (obj[i].start)) arrayObjGaps.push({ start: obj[i-1].end, end: obj[i].start, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})//recently added

                    // if(i !== 0 && i !== (commentedSelectionsGlobal.length-1) && parseInt(commentedSelectionsGlobal[i].end) + 1 <= parseInt(commentedSelectionsGlobal[i+1].start)) arrayObjGapsCommented.push({ start: parseInt(commentedSelectionsGlobal[i].end)-offset, end: parseInt(commentedSelectionsGlobal[i+1].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                    // if(i === 0 && parseInt(commentedSelectionsGlobal[i].start)-offset - 1 >= 0) arrayObjGapsCommented.push({ start: 0, end: parseInt(commentedSelectionsGlobal[i].start) - offset, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                    // if(i === 0 && parseInt(commentedSelectionsGlobal[i].end) + 1 <= parseInt(commentedSelectionsGlobal[i+1].start)) arrayObjGapsCommented.push({ start: parseInt(commentedSelectionsGlobal[i].end) - offset, end: parseInt(commentedSelectionsGlobal[i+1].start) - offset, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})// recently added
                    // if(i === (commentedSelectionsGlobal.length-1) && parseInt(commentedSelectionsGlobal[i].end) - offset + 1 <= details.length -1) arrayObjGapsCommented.push({ start: parseInt(commentedSelectionsGlobal[i].end)-offset, end: details.length -1, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                    // if(i === (commentedSelectionsGlobal.length-1) && parseInt(commentedSelectionsGlobal[i-1].end) + 1 <= parseInt(commentedSelectionsGlobal[i].start) && (parseInt(commentedSelectionsGlobal[i-1].end)) > (parseInt(commentedSelectionsGlobal[i].start))) arrayObjGapsCommented.push({ start: parseInt(commentedSelectionsGlobal[i-1].end) - offset, end: parseInt(commentedSelectionsGlobal[i].start) - offset, style: { fontFamily: customFontFamily, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})//recently added. expand to check duplicates
                  }
                  let overall;
                  if(arrayObj.lenght>0 || arrayObjGaps.length>0){
                    overall = [...arrayObj, ...arrayObjGaps].sort(compareFn);
                  }else{
                    //initialization
                    let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                    overall = [...ContentBreakDown('matches', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                    // if(!(rangesMatched[0]&&rangesMatched[0].type!=='initialize')) setRangesMatched([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                  }
                  
                  //retrieve and include actual content
                  // for(let i = 0; i < overall.length; i++){
                  // //  overall[i].id = i;
                  //   overall[i].view = 'Matches';
                  //   overall[i].viewUsed = '';
                  //   overall[i].id = item.id;
                  //   overall[i].name = item.name;
                  //   overall[i].title = item.title;
                  //   overall[i].category = item.category;
                  //   overall[i].chapter = options.chapter;
                  //   overall[i].dataCounter = initials.dataCounter;
                  //   overall[i].index = i;
                  //   overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                  //   overall[i].sentence1 = overall[i].sentence;//make a copy
                  //   overall[i].start1 = overall[i].start;//make a copy
                  //   overall[i].end1 = overall[i].end;//make a copy
                  //   if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end;}
                  //   if(!overall[i].sentence3){overall[i].sentence3 = overall[i].sentence; overall[i].start3 = overall[i].start; overall[i].end3 = overall[i].end;}
                  //   if(!overall[i].sentence4){overall[i].sentence4 = overall[i].sentence; overall[i].start4 = overall[i].start; overall[i].end4 = overall[i].end;}
                  // }

                  for(let i = 0; i < overall.length; i++){
                    // overall[i].id = i;
                    overall[i].view = 'Matches';
                    overall[i].viewUsed = '';
                    overall[i].id = item.id;
                    overall[i].name = item.name;
                    overall[i].title = item.title;
                    overall[i].category = item.category;
                    overall[i].chapter = options.chapter;
                    overall[i].dataCounter = initials.dataCounter;
                    overall[i].index = i;
                    overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                    overall[i].component = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>
                    overall[i].sentence1 = overall[i].sentence;//make a copy
                    overall[i].start1 = overall[i].start;//make a copy
                    overall[i].end1 = overall[i].end;//make a copy
                    overall[i].component1 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence1}</Text>
                    if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end; overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>}
                    if(overall[i].type !== 'tag'){
                      if(overall[i].type !== 'match'){
                        if(overall[i].type !== 'nongap'){
                          if(overall[i+1]){
                            if(overall[i+1].type !== 'tag'){
                              if(overall[i+1].type !== 'match'){
                                overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                                overall[i].start2 = overall[i].start;
                                overall[i].end2 = overall[i+1].end;
                                overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence2}</Text>
                                overall[i+1].sentence2 = '';
                              }
                            }
                          }
                        }
                      }
                    }else{
                      overall[i].sentence3 = '';
                      overall[i].start3 = overall[i].end;
                      overall[i].end3 = overall[i].end;
                      overall[i].component3 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence3}</Text>
                      overall[i].sentence4 = overall[i].sentence;
                      overall[i].start4 = overall[i].start;
                      overall[i].end4 = overall[i].end;
                      overall[i].component4 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence4}</Text>
                      for(let j = i; j < overall.length; j++){
                        if(overall[j+1]){
                          if(overall[j+1].type !== 'tag'){
                            overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                            overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                            overall[i].start3 = overall[i].end;
                            overall[i].end3 = overall[j+1].end;
                            overall[i].component3 = <Text>{overall[i].component3}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                            overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                            overall[i].start4 = overall[i].start;
                            overall[i].end4 = overall[j+1].end;
                            overall[i].component4 = <Text>{overall[i].component4}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                          }else{
                            break;
                          }
                        }
                      }
                    }
                  }
                  initials.rangesMatched2 = overall;
                  rangesMatched2 = overall;
                  setRangesMatched(overall);

                }else{
                  let arrayObj =[];
                  let arrayObjGaps =[];
                  for(let i=obj.length-1;i>-1;i--){
                    // let range = new Range();
                    // range.setStart(data.details, obj[i].start);
                    // range.setEnd(data.details, obj[i].end);
                    // // console.log(range.toString());
                    // styleSelected(range, {backgroundColor: '#f1f41f'}, {});
                    arrayObj.push({start: obj[i].start, end: obj[i].end, style: { fontFamily: customFontFamily, backgroundColor: colors.secondary[11], fontSize: fs }})
                    if(i !== (obj.length-1) && obj[i].end + 1 < obj[i+1].start) arrayObjGaps.push({ start: obj[i].end, end: obj[i+1].start, style: { fontFamily: customFontFamily, fontSize: fs }})
                    if(i === 0 && obj[i].start - 1 > 0) arrayObjGaps.push({ start: 0, end: obj[i].start, style: { fontFamily: customFontFamily, fontSize: fs }})
                    if(i === (obj.length-1) && obj[i].end + 1 < details.length -1) arrayObjGaps.push({ start: obj[i].end, end: details.length -1, style: { fontFamily: customFontFamily, fontSize: fs }})
                  }
                  if(arrayObj.lenght>0 || arrayObjGaps.length>0) setRangesMatched([...arrayObj, ...arrayObjGaps]);
                }
              }
            // }

            // code for styled selection
            let arrayObjStyled =[];
            let arrayObjGapsStyled =[];
            // if(!formatting1){
              // if(!criteria.split('-')[0] || criteria.split('-')[0] === 'undefined' || criteria.split('-')[0] === ''){// do not run this section if there is a search term
              if(initials.useSelectionForAll){
                // let offset = 0;
                // for(let i=initials.styledSelectionsGlobal.length-1;i>-1;i--){
                //   offset = chapt;
                //   if(remote === false){
                //     // arrayObjStyled.push({ start: parseInt(styledSelections[i].start)-offset, end: parseInt(styledSelections[i].end)-offset, style: { backgroundColor: JSON.parse(styledSelections[i].highlighter).backgroundColor, fontSize: fs }})
                //     // arrayObjStyled.push({ start: parseInt(styledSelections[i].start)-offset, end: parseInt(styledSelections[i].end)-offset, style: { backgroundColor: styledSelections[i].highlighter.backgroundColor, fontSize: fs }})
                //     arrayObjStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].start)-offset, end: parseInt(initials.styledSelectionsGlobal[i].end)-offset, type: initials.styledSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                //   }else{
                //     arrayObjStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].start)-offset, end: parseInt(initials.styledSelectionsGlobal[i].end)-offset, type: initials.styledSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                //     // arrayObjStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].start)-offset, end: parseInt(initials.styledSelectionsGlobal[i].end)-offset, style: { fontFamily: customFontFamily, backgroundColor: initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: fs, position: 'absolute', textShadowOffset: {width: 5, height: 5}, textShadowColor: '#f13939' }})
                //   }
                //   //previous color to the gaps was: color: '#e3e3e3', 
                //   // if(i !== 0 && i !== (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].start) - 1 > parseInt(initials.styledSelectionsGlobal[i-1].end)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i-1].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs }})//added recently
                //   if(i !== 0 && i !== (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].end) + 1 <= parseInt(initials.styledSelectionsGlobal[i+1].start)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i+1].start)-offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                //   // if(i !== 0 && i !== (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i-1].end) + 1 < parseInt(initials.styledSelectionsGlobal[i].start) && arrayObjGapsStyled.filter(gaps=>!(gaps.start === (parseInt(initials.styledSelectionsGlobal[i-1].end)-offset) && gaps.end === (parseInt(initials.styledSelectionsGlobal[i].start)-offset))).length === 0) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i-1].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs }})//recently added. expand to not include ones with end smaller than start
                //   if(i === 0 && parseInt(initials.styledSelectionsGlobal[i].start) - offset - 1 >= 0) arrayObjGapsStyled.push({ start: 0, end: parseInt(initials.styledSelectionsGlobal[i].start) - offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                //   if(i === 0 && initials.styledSelectionsGlobal[i+1] && parseInt(initials.styledSelectionsGlobal[i].end) + 1 <= parseInt(initials.styledSelectionsGlobal[i+1].start)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i+1].start)-offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})// recently added
                //   if(i === (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].end) - offset + 1 <= details.length -1) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end) - offset, end: details.length -1, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                //   // if(i === (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].end-offset) - 1 > details.length -1) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end)-offset, end: details.length -1, style: { fontFamily: customFontFamily, fontSize: fs }})//recently added
                //   if(i === (initials.styledSelectionsGlobal.length-1) && initials.styledSelectionsGlobal[i-1] && parseInt(initials.styledSelectionsGlobal[i-1].end) + 1 <= parseInt(initials.styledSelectionsGlobal[i].start) && (parseInt(initials.styledSelectionsGlobal[i-1].end) - offset) > (parseInt(initials.styledSelectionsGlobal[i].start)-offset)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i-1].end)-offset, end: parseInt(initials.styledSelectionsGlobal[i].start)-offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})//recently added. expand to check duplicates
                // }
                // if(arrayObjStyled.lenght>0 || arrayObjGapsStyled.length>0){
                //   let overall = [...arrayObjStyled, ...arrayObjGapsStyled].sort(compareFn);
                //   rangesStyled2 = overall;
                //   setRangesStyled(overall);
                // }else{
                //   //initialization
                //   let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                //   rangesStyled2 = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                //   setRangesStyled(rangesStyled2);
                //   // if(!(rangesStyled[0]&&rangesStyled[0].type!=='initialize')) setRangesStyled([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                // }

                // console.log('selectText initials.styledSelectionsGlobal');
                // alert(remote?initials.styledSelectionsGlobal.map(v=>v.highlighter.backgroundColor).join(', '):initials.styledSelectionsGlobal.map(v=>v.highlighter).join(', '));
                let offset;
                offset = chapt;
                // arrayObjGapsStyled = rangesSelected2;
                // for(let k=0;k<rangesSelected2.length;k++){
                //   arrayObjGapsStyled.push(rangesSelected2[k]);
                // }

                // alert('commented...............................');
                // console.log(initials.commentedSelectionsGlobal);
                try{
                for(let k=rangesSelected2.length-1;k>-1;k--){
                  // let filter = initials.styledSelectionsGlobal.filter(v=>v.start <= rangesStyled2[k].start && v.end >= rangesStyled2[k].end);
                  for(let i=initials.styledSelectionsGlobal.length-1;i>-1;i--){
                    if(rangesSelected2[k].type !== 'tag' && rangesSelected2[k].type !== 'nongap'){
                      if(parseInt(initials.styledSelectionsGlobal[i].start) - offset <= rangesSelected2[k].start && parseInt(initials.styledSelectionsGlobal[i].end) - offset >= rangesSelected2[k].end){
                        // if(initials.commentedSelectionsGlobal[i].start - offset <= rangesSelected2[k].start && initials.commentedSelectionsGlobal[i].end - offset >= rangesSelected2[k].end){
                        let commented = [];
                        if(initials.commentedSelectionsGlobal.length > 0) commented = initials.commentedSelectionsGlobal.filter(v=>parseInt(v.start) - offset <= rangesSelected2[k].start && parseInt(v.end) - offset >= rangesSelected2[k].end);
                        // if(commented&&commented.length > 0 && k < 3) alert(commented.length);
                        if(remote === false){
                          // style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }// ContentBreakDown Style
                          arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, textShadowColor: (commented&&commented.length > 0?tsc:null), textShadowOffset: (commented&&commented.length > 0?tso:null), textShadowRadius: (commented&&commented.length > 0?tsr:null), backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?initials.styledSelectionsGlobal[i].highlighter:initials.styledSelectionsGlobal[i].highlighter, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress });// ContentBreakDown Style
                          // arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?initials.styledSelectionsGlobal[i].highlighter:initials.styledSelectionsGlobal[i].highlighter, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress });// ContentBreakDown Style
                          // arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress });
                          // arrayObjGapsStyled[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                        }else{
                          arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, textShadowColor: (commented&&commented.length > 0?tsc:null), textShadowOffset: (commented&&commented.length > 0?tso:null), textShadowRadius: (commented&&commented.length > 0?tsr:null), backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?initials.styledSelectionsGlobal[i].highlighter.backgroundColor:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress }); // ContentBreakDown Style
                          // arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?initials.styledSelectionsGlobal[i].highlighter.backgroundColor:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress }); // ContentBreakDown Style
                          // arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress });
                          // arrayObjGapsStyled[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                        }
                      }
                    }else{
                      if(rangesSelected2[k].type === 'tag'){
                        
                      }
                    }
                  }
                  // arrayObjGapsStyled.push(...ContentBreakDown('matches', '', rangesSelected2[i], parseInt(rangesSelected2[i].start), parseInt(rangesSelected2[i].end), offset, i, details, initials.content.toString()))
                }
                for(let k=rangesSelected2.length-1;k>-1;k--){
                  // delete rangesSelected2[k].style.backgroundColor;
                  // delete rangesSelected2[k].style.borderBottomStyle;
                  // delete rangesSelected2[k].style.borderBottomWidth;
                  // delete rangesSelected2[k].style.textDecorationColor;
                  // delete rangesSelected2[k].style.textDecorationLine;
                  // let filter = initials.styledSelectionsGlobal.filter(v=>v.start <= rangesStyled2[k].start && v.end >= rangesStyled2[k].end);
                  for(let i=initials.styledSelectionsGlobal.length-1;i>-1;i--){
                    if(arrayObjGapsStyled.findIndex(v=>v.start===rangesSelected2[k].start && v.end===rangesSelected2[k].end) === -1){
                      // console.log('selecteText styling----tags and gaps--------');
                      // console.log(rangesSelected2[k].style);
                      // console.log(initials.styledSelectionsGlobal[i].highlighter);
                      let commented = [];
                      if(initials.commentedSelectionsGlobal.length > 0) commented = initials.commentedSelectionsGlobal.filter(v=>parseInt(v.start) - offset <= rangesSelected2[k].start && parseInt(v.end) - offset >= rangesSelected2[k].end);
                      // if(commented&&commented.length > 0 && k < 3) alert(commented.length);
                      if(rangesSelected2[k].type !== 'tag' && rangesSelected2[k].type !== 'nongap'){
                        if(remote === false){
                          arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null, backgroundColor: (commented&&commented.length > 0?colors.decor[11]:null), textShadowColor: (commented&&commented.length > 0?tsc:null), textShadowOffset: (commented&&commented.length > 0?tso:null), textShadowRadius: (commented&&commented.length > 0?tsr:null)}, onPress: rangesSelected2[k].onPress });
                          // rangesStyled2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                        }else{
                          // console.log('--for styled-----rangesSelected2[k].style---');
                          // console.log(rangesSelected2[k].style);
                          arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null, backgroundColor: (commented&&commented.length > 0?colors.decor[11]:null), textShadowColor: (commented&&commented.length > 0?tsc:null), textShadowOffset: (commented&&commented.length > 0?tso:null), textShadowRadius: (commented&&commented.length > 0?tsr:null)}, onPress: rangesSelected2[k].onPress });
                          // rangesStyled2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                        }
                      }else{
                        // if(rangesSelected2[k].type === 'tag'){
                          if(remote === false){
                            arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress });
                            // rangesStyled2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }else{
                            arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress });
                            // rangesStyled2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }

                          // if(remote === false){
                          //   // style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }// ContentBreakDown Style
                          //   arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?initials.styledSelectionsGlobal[i].highlighter:initials.styledSelectionsGlobal[i].highlighter, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing, marginBottom: 10, paddingHorizontal: 5 }, onPress: rangesSelected2[k].onPress });// ContentBreakDown Style
                          // }else{
                          //   arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?initials.styledSelectionsGlobal[i].highlighter.backgroundColor:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing, marginBottom: 10, paddingHorizontal: 5 }, onPress: rangesSelected2[k].onPress }); // ContentBreakDown Style
                          // }
                        // }
                      }
                    }
                  }
                  // arrayObjGapsStyled.push(...ContentBreakDown('matches', '', rangesSelected2[i], parseInt(rangesSelected2[i].start), parseInt(rangesSelected2[i].end), offset, i, details, initials.content.toString()))
                }
                }catch(err){
                  alert(err);
                  for(let k=rangesSelected2.length-1;k>-1;k--){
                    // let filter = initials.styledSelectionsGlobal.filter(v=>v.start <= rangesStyled2[k].start && v.end >= rangesStyled2[k].end);
                    for(let i=initials.styledSelectionsGlobal.length-1;i>-1;i--){
                      if(rangesSelected2[k].type !== 'tag' && rangesSelected2[k].type !== 'nongap'){
                        if(parseInt(initials.styledSelectionsGlobal[i].start) - offset <= rangesSelected2[k].start && parseInt(initials.styledSelectionsGlobal[i].end) - offset >= rangesSelected2[k].end){
                          // if(initials.commentedSelectionsGlobal[i].start - offset <= rangesSelected2[k].start && initials.commentedSelectionsGlobal[i].end - offset >= rangesSelected2[k].end){
                          if(remote === false){
                            // style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }// ContentBreakDown Style
                            // arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, textShadowColor: commented&&commented.length > 0?tsc:null, textShadowOffset: commented&&commented.length > 0?tso:null, textShadowRadius: commented&&commented.length > 0?tsr:null, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?initials.styledSelectionsGlobal[i].highlighter:initials.styledSelectionsGlobal[i].highlighter, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress });// ContentBreakDown Style
                            arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?initials.styledSelectionsGlobal[i].highlighter:initials.styledSelectionsGlobal[i].highlighter, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress });// ContentBreakDown Style
                            // arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress });
                            // arrayObjGapsStyled[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }else{
                            // arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, textShadowColor: commented&&commented.length > 0?tsc:null, textShadowOffset: commented&&commented.length > 0?tso:null, textShadowRadius: commented&&commented.length > 0?tsr:null, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?initials.styledSelectionsGlobal[i].highlighter.backgroundColor:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress }); // ContentBreakDown Style
                            arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?initials.styledSelectionsGlobal[i].highlighter.backgroundColor:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.styledSelectionsGlobal[i].isStyledTags !== undefined?initials.styledSelectionsGlobal[i].isStyledTags:null})?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress }); // ContentBreakDown Style
                            // arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress });
                            // arrayObjGapsStyled[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }
                        }
                      }else{
                        if(rangesSelected2[k].type === 'tag'){
                        
                        }
                      }
                    }
                    // arrayObjGapsStyled.push(...ContentBreakDown('matches', '', rangesSelected2[i], parseInt(rangesSelected2[i].start), parseInt(rangesSelected2[i].end), offset, i, details, initials.content.toString()))
                  }
                  for(let k=rangesSelected2.length-1;k>-1;k--){
                    // let filter = initials.styledSelectionsGlobal.filter(v=>v.start <= rangesStyled2[k].start && v.end >= rangesStyled2[k].end);
                    for(let i=initials.styledSelectionsGlobal.length-1;i>-1;i--){
                      if(arrayObjGapsStyled.findIndex(v=>v.start===rangesSelected2[k].start && v.end===rangesSelected2[k].end) === -1){
                        // console.log('selecteText styling----tags and gaps--------');
                        // console.log(rangesSelected2[k].style);
                        // console.log(initials.styledSelectionsGlobal[i].highlighter);
                        if(rangesSelected2[k].type !== 'tag' && rangesSelected2[k].type !== 'nongap'){
                          if(remote === false){
                            arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress });
                            // rangesStyled2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }else{
                            arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress });
                            // rangesStyled2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }
                        }else{
                          // if(rangesSelected2[k].type === 'tag'){
                            if(remote === false){
                              arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress });
                              // rangesStyled2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                            }else{
                              arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress });
                              // rangesStyled2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                            }

                            // if(remote === false){
                            //   // style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonGapsContentObj.type==='tag'?tagColor:nonTagColor, backgroundColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, borderBottomWidth: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?0:null, borderBottomStyle: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?null:null, textDecorationLine: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?'underline':null, textDecorationColor: nonGapsContentObj.type==='tag'?null:isSelected(start + offset, end + offset)?colors.primary[3]:null, fontSize: nonGapsContentObj.type==='tag'?fs:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }// ContentBreakDown Style
                            //   arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?initials.styledSelectionsGlobal[i].highlighter:initials.styledSelectionsGlobal[i].highlighter, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing, marginBottom: 10, paddingHorizontal: 5 }, onPress: rangesSelected2[k].onPress });// ContentBreakDown Style
                            // }else{
                            //   arrayObjGapsStyled.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?initials.styledSelectionsGlobal[i].highlighter.backgroundColor:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, borderBottomWidth: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.styledSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing, marginBottom: 10, paddingHorizontal: 5 }, onPress: rangesSelected2[k].onPress }); // ContentBreakDown Style
                            // }
                          // }
                        }
                      }
                    }
                    // arrayObjGapsStyled.push(...ContentBreakDown('matches', '', rangesSelected2[i], parseInt(rangesSelected2[i].start), parseInt(rangesSelected2[i].end), offset, i, details, initials.content.toString()))
                  }
                }
                //add comments here using text shadow
                let overall;
                if(arrayObjStyled.lenght>0 || arrayObjGapsStyled.length>0){
                  overall = [...arrayObjStyled, ...arrayObjGapsStyled].sort(compareFn);
                }else{
                  //initialization
                  let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                  overall = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                  // if(!(rangesStyled[0]&&rangesStyled[0].type!=='initialize')) setRangesStyled([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                }

                //retrieve and include actual content
                for(let i = 0; i < overall.length; i++){
                  // overall[i].id = i;
                  overall[i].view = 'Styled';
                  overall[i].viewUsed = '';
                  overall[i].id = item.id;
                  overall[i].name = item.name;
                  overall[i].title = item.title;
                  overall[i].category = item.category;
                  overall[i].chapter = options.chapter;
                  overall[i].dataCounter = initials.dataCounter;
                  overall[i].index = i;
                  overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                  overall[i].component = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>
                  overall[i].sentence1 = overall[i].sentence;//make a copy
                  overall[i].start1 = overall[i].start;//make a copy
                  overall[i].end1 = overall[i].end;//make a copy
                  overall[i].component1 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence1}</Text>
                  if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end; overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>}
                  if(overall[i].type !== 'tag'){
                    if(overall[i].type !== 'nongap'){
                      if(overall[i+1]){
                        if(overall[i+1].type !== 'tag'){
                          overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                          overall[i].start2 = overall[i].start;
                          overall[i].end2 = overall[i+1].end;
                          overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence2}</Text>
                          overall[i+1].sentence2 = '';
                        }
                      }
                    }
                  }else{
                    overall[i].sentence3 = '';
                    overall[i].start3 = overall[i].end;
                    overall[i].end3 = overall[i].end;
                    overall[i].component3 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence3}</Text>
                    overall[i].sentence4 = overall[i].sentence;
                    overall[i].start4 = overall[i].start;
                    overall[i].end4 = overall[i].end;
                    overall[i].component4 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence4}</Text>
                    for(let j = i; j < overall.length; j++){
                      if(overall[j+1]){
                        if(overall[j+1].type !== 'tag'){
                          overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                          overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                          overall[i].start3 = overall[i].end;
                          overall[i].end3 = overall[j+1].end;
                          overall[i].component3 = <Text>{overall[i].component3}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                          overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                          overall[i].start4 = overall[i].start;
                          overall[i].end4 = overall[j+1].end;
                          overall[i].component4 = <Text>{overall[i].component4}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                        }else{
                          break;
                        }
                      }
                    }
                  }
                }
                // console.log('-----------------------------');
                // console.log(overall);
                initials.rangesStyled2 = overall;
                rangesStyled2 = overall;
                setRangesStyled(overall);
                

              }else{// !initials.useSelectionForAll
                // p[0].textContent = data.details;
                // for(let i=0;i<styledSelections.length;i++){
                // alert('styledSelections:'+JSON.stringify(styledSelections));
                // alert('sObj.title:'+sObj.title);
                // alert('options.chapter:'+options.chapter);
                // alert('styledSelections.length:'+styledSelections.length);
                let offset = 0;
                for(let i=initials.styledSelectionsGlobal.length-1;i>-1;i--){
                  // if(styledSelections[i].title == sObj.title && parseInt(styledSelections[i].chapter) == options.chapter && parseInt(styledSelections[i].paragraph) == options.paragraph){
                  // alert('highlighter'+Object.keys(JSON.parse(styledSelections[i].highlighter)));
                  // alert('highlighter'+Object.values(JSON.parse(styledSelections[i].highlighter)));
                  // alert('backgroundColor'+JSON.parse(styledSelections[i].highlighter).backgroundColor);
                  // let offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, parseInt(initials.styledSelectionsGlobal[i].start)).offset;
                  // offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, (parseInt(initials.styledSelectionsGlobal[i].start) - parseInt(chapters[options.chapter]))).offset;
                  offset = chapt;
                  if(remote === false){
                    // arrayObjStyled.push({ start: parseInt(styledSelections[i].start)-offset, end: parseInt(styledSelections[i].end)-offset, style: { backgroundColor: JSON.parse(styledSelections[i].highlighter).backgroundColor, fontSize: fs }})
                    // arrayObjStyled.push({ start: parseInt(styledSelections[i].start)-offset, end: parseInt(styledSelections[i].end)-offset, style: { backgroundColor: styledSelections[i].highlighter.backgroundColor, fontSize: fs }})
                    arrayObjStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].start)-offset, end: parseInt(initials.styledSelectionsGlobal[i].end)-offset, type: initials.styledSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  }else{
                    arrayObjStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].start)-offset, end: parseInt(initials.styledSelectionsGlobal[i].end)-offset, type: initials.styledSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.styledSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.styledSelectionsGlobal[i].type==='tag'?null:initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: initials.styledSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                    // arrayObjStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].start)-offset, end: parseInt(initials.styledSelectionsGlobal[i].end)-offset, style: { fontFamily: customFontFamily, backgroundColor: initials.styledSelectionsGlobal[i].highlighter.backgroundColor, fontSize: fs, position: 'absolute', textShadowOffset: {width: 5, height: 5}, textShadowColor: '#f13939' }})
                  }
                  //previous color to the gaps was: color: '#e3e3e3', 
                  // if(i !== 0 && i !== (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].start) - 1 > parseInt(initials.styledSelectionsGlobal[i-1].end)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i-1].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs }})//added recently
                  if(i !== 0 && i !== (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].end) + 1 <= parseInt(initials.styledSelectionsGlobal[i+1].start)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i+1].start)-offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  // if(i !== 0 && i !== (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i-1].end) + 1 < parseInt(initials.styledSelectionsGlobal[i].start) && arrayObjGapsStyled.filter(gaps=>!(gaps.start === (parseInt(initials.styledSelectionsGlobal[i-1].end)-offset) && gaps.end === (parseInt(initials.styledSelectionsGlobal[i].start)-offset))).length === 0) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i-1].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs }})//recently added. expand to not include ones with end smaller than start
                  if(i === 0 && parseInt(initials.styledSelectionsGlobal[i].start) - offset - 1 >= 0) arrayObjGapsStyled.push({ start: 0, end: parseInt(initials.styledSelectionsGlobal[i].start) - offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  if(i === 0 && initials.styledSelectionsGlobal[i+1] && parseInt(initials.styledSelectionsGlobal[i].end) + 1 <= parseInt(initials.styledSelectionsGlobal[i+1].start)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i+1].start)-offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})// recently added
                  if(i === (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].end) - offset + 1 <= details.length -1) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end) - offset, end: details.length -1, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  // if(i === (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].end-offset) - 1 > details.length -1) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end)-offset, end: details.length -1, style: { fontFamily: customFontFamily, fontSize: fs }})//recently added
                  if(i === (initials.styledSelectionsGlobal.length-1) && initials.styledSelectionsGlobal[i-1] && parseInt(initials.styledSelectionsGlobal[i-1].end) + 1 <= parseInt(initials.styledSelectionsGlobal[i].start) && (parseInt(initials.styledSelectionsGlobal[i-1].end) - offset) > (parseInt(initials.styledSelectionsGlobal[i].start)-offset)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i-1].end)-offset, end: parseInt(initials.styledSelectionsGlobal[i].start)-offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})//recently added. expand to check duplicates
                  // if(i === (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].end) + 1 < parseInt(initials.styledSelectionsGlobal[i+1].start) && (parseInt(initials.styledSelectionsGlobal[i].end) - offset) > (parseInt(initials.styledSelectionsGlobal[i+1].start)-offset)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i-1].end)-offset, end: parseInt(initials.styledSelectionsGlobal[1].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs }})//recently added. expand to check duplicates
                  // if(i !== 0 && i !== (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].start) - 1 > parseInt(initials.styledSelectionsGlobal[i+1].end)) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i+1].end) - offset, end: parseInt(initials.styledSelectionsGlobal[i].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs }})
                  // if(i === 0 && parseInt(initials.styledSelectionsGlobal[i].end) + 1 < details.length -1) arrayObjGapsStyled.push({ start: parseInt(initials.styledSelectionsGlobal[i].end)-offset, end: details.length -1, style: { fontFamily: customFontFamily, fontSize: fs }})
                  // if(i === (initials.styledSelectionsGlobal.length-1) && parseInt(initials.styledSelectionsGlobal[i].start) - 1 > 0) arrayObjGapsStyled.push({ start: 0, end: parseInt(initials.styledSelectionsGlobal[i].start)-offset, style: { fontFamily: customFontFamily, fontSize: fs }})
                  // styleSelected(range, styledSelections[i].highlighter, {});
                  // }
                }
                // alert('arrayObjStyled:');
                // alert(arrayObjStyled);
                // console.log(arrayObjStyled);
                // alert('arrayObjGapsStyled:');
                // alert(arrayObjGapsStyled);
                // console.log(arrayObjGapsStyled);
                // console.log(details.length);

                let overall;
                if(arrayObjStyled.lenght>0 || arrayObjGapsStyled.length>0){
                  overall = [...arrayObjStyled, ...arrayObjGapsStyled].sort(compareFn);
                  // for(let i=0;i<overall.length;i++){
                  //   if(overall[i].type === 'tag'){
                  //     if(i===0){
                  //       overall[i].end = overall[i].end - 3;
                  //     }else{
                  //       if(i===1){
                  //         // overall[i].start = overall[i].start - 3;
                  //         overall[i].end = overall[i].end - 6;
                  //       }else{
                  //         // overall[i].start = overall[i].start - 3;
                  //         overall[i].end = overall[i].end - 3;
                  //       }
                  //     }
                  //   }
                  // }
                  
                  // console.log('rangesStyled');console.log(overall);
                }else{
                  //initialization
                  let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                  overall = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                  // if(!(rangesStyled[0]&&rangesStyled[0].type!=='initialize')) setRangesStyled([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                }

                //retrieve and include actual content
                for(let i = 0; i < overall.length; i++){
                  // overall[i].id = i;
                  overall[i].view = 'Styled';
                  overall[i].viewUsed = '';
                  overall[i].id = item.id;
                  overall[i].name = item.name;
                  overall[i].title = item.title;
                  overall[i].category = item.category;
                  overall[i].chapter = options.chapter;
                  overall[i].dataCounter = initials.dataCounter;
                  overall[i].index = i;
                  overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                  overall[i].component = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>
                  overall[i].sentence1 = overall[i].sentence;//make a copy
                  overall[i].start1 = overall[i].start;//make a copy
                  overall[i].end1 = overall[i].end;//make a copy
                  overall[i].component1 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence1}</Text>
                  if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end; overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>}
                  if(overall[i].type !== 'tag'){
                    if(overall[i].type !== 'nongap'){
                      if(overall[i+1]){
                        if(overall[i+1].type !== 'tag'){
                          overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                          overall[i].start2 = overall[i].start;
                          overall[i].end2 = overall[i+1].end;
                          overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence2}</Text>
                          overall[i+1].sentence2 = '';
                        }
                      }
                    }
                  }else{
                    overall[i].sentence3 = '';
                    overall[i].start3 = overall[i].end;
                    overall[i].end3 = overall[i].end;
                    overall[i].component3 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence3}</Text>
                    overall[i].sentence4 = overall[i].sentence;
                    overall[i].start4 = overall[i].start;
                    overall[i].end4 = overall[i].end;
                    overall[i].component4 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence4}</Text>
                    for(let j = i; j < overall.length; j++){
                      if(overall[j+1]){
                        if(overall[j+1].type !== 'tag'){
                          overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                          overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                          overall[i].start3 = overall[i].end;
                          overall[i].end3 = overall[j+1].end;
                          overall[i].component3 = <Text>{overall[i].component3}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                          overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                          overall[i].start4 = overall[i].start;
                          overall[i].end4 = overall[j+1].end;
                          overall[i].component4 = <Text>{overall[i].component4}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                        }else{
                          break;
                        }
                      }
                    }
                  }
                }
                initials.rangesStyled2 = overall;
                rangesStyled2 = overall;
                setRangesStyled(overall);

              }
              // console.log(rangesStyled);
              // }
            // }
            
            // code for commented selection
            // if(!sObj.term && sObj.header){
            // alert(criteria);
            let arrayObjCommented =[];
            let arrayObjGapsCommented =[];
            // if(!formatting1){
              // if(!criteria.split('-')[0] || criteria.split('-')[0] === 'undefined' || criteria.split('-')[0] === ''){// do not run this section if there is a search term
              if(initials.useSelectionForAll){
                // let offset
                // for(let i=initials.commentedSelectionsGlobal.length-1;i>-1;i--){
                //   // if(commentedSelections[i].title == sObj.title && parseInt(commentedSelections[i].chapter) == options.chapter && parseInt(commentedSelections[i].paragraph) == options.paragraph){
                //   // offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, parseInt(initials.commentedSelectionsGlobal[i].start)).offset;
                //   // offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, (parseInt(initials.commentedSelectionsGlobal[i].start) - parseInt(chapters[options.chapter]))).offset;
                //   offset = chapt;
                //   if(remote === false){
                //     // arrayObjCommented.push({ start: parseInt(commentedSelections[i].start)-offset, end: parseInt(commentedSelections[i].end)-offset, style: { backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(JSON.parse(commentedSelections[i].comment).comment), comment: JSON.parse(commentedSelections[i].comment).comment })
                //     // arrayObjCommented.push({ start: parseInt(commentedSelections[i].start)-offset, end: parseInt(commentedSelections[i].end)-offset, style: { backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(commentedSelections[i].comment.comment), comment: commentedSelections[i].comment.comment })
                //     arrayObjCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].start)-offset, end: parseInt(initials.commentedSelectionsGlobal[i].end)-offset, type: initials.commentedSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: initials.commentedSelectionsGlobal[i].type==='tag'?null:()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment })
                //   }else{
                //     arrayObjCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].start)-offset, end: parseInt(initials.commentedSelectionsGlobal[i].end)-offset, type: initials.commentedSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: initials.commentedSelectionsGlobal[i].type==='tag'?null:()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment})
                //   }
                //   //previous color to the gaps was: color: '#e3e3e3', 
                //   if(i !== 0 && i !== (initials.commentedSelectionsGlobal.length-1) && parseInt(initials.commentedSelectionsGlobal[i].end) + 1 <= parseInt(initials.commentedSelectionsGlobal[i+1].start)) arrayObjGapsCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].end)-offset, end: parseInt(initials.commentedSelectionsGlobal[i+1].start)-offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                //   if(i === 0 && parseInt(initials.commentedSelectionsGlobal[i].start)-offset - 1 >= 0) arrayObjGapsCommented.push({ start: 0, end: parseInt(initials.commentedSelectionsGlobal[i].start) - offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                //   if(i === 0 && initials.commentedSelectionsGlobal[i+1] && parseInt(initials.commentedSelectionsGlobal[i].end) + 1 <= parseInt(initials.commentedSelectionsGlobal[i+1].start)) arrayObjGapsCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].end) - offset, end: parseInt(initials.commentedSelectionsGlobal[i+1].start) - offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})// recently added
                //   if(i === (initials.commentedSelectionsGlobal.length-1) && parseInt(initials.commentedSelectionsGlobal[i].end) - offset + 1 <= details.length -1) arrayObjGapsCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].end)-offset, end: details.length -1, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                //   if(i === (initials.commentedSelectionsGlobal.length-1) && initials.commentedSelectionsGlobal[i-1] && parseInt(initials.commentedSelectionsGlobal[i-1].end) + 1 <= parseInt(initials.commentedSelectionsGlobal[i].start) && (parseInt(initials.commentedSelectionsGlobal[i-1].end)) > (parseInt(initials.commentedSelectionsGlobal[i].start))) arrayObjGapsCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i-1].end) - offset, end: parseInt(initials.commentedSelectionsGlobal[i].start) - offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})//recently added. expand to check duplicates
                //   // styleSelected(range, styledSelections[i].highlighter, {});
                //   // }
                // }
                // // alert('arrayObjCommented:'+JSON.stringify(arrayObjCommented));
                // // alert('arrayObjGapsCommented:'+JSON.stringify(arrayObjGapsCommented));
                // if(arrayObjCommented.lenght>0 || arrayObjGapsCommented.length>0){
                //   let overall = [...arrayObjCommented, ...arrayObjGapsCommented].sort(compareFn);
                //   rangesCommented2 = overall;
                //   setRangesCommented(overall);
                // }else{
                //   //initialization
                //   let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                //   rangesCommented2 = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                //   setRangesCommented(rangesCommented2);
                //   // if(!(rangesCommented[0]&&rangesCommented[0].type!=='initialize')) setRangesCommented([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                // }

                let offset;
                offset = chapt;
                // arrayObjGapsCommented = rangesSelected2;
                // for(let k=0;k<rangesSelected2.length;k++){
                //   arrayObjGapsCommented.push(rangesSelected2[k]);
                // }
                try{
                for(let k=rangesSelected2.length-1;k>-1;k--){
                  // let filter = initials.styledSelectionsGlobal.filter(v=>v.start <= rangesStyled2[k].start && v.end >= rangesStyled2[k].end);
                  for(let i=initials.commentedSelectionsGlobal.length-1;i>-1;i--){
                    if(rangesSelected2[k].type !== 'tag' && rangesSelected2[k].type !== 'nongap'){
                      if(parseInt(initials.commentedSelectionsGlobal[i].start) - offset <= rangesSelected2[k].start && parseInt(initials.commentedSelectionsGlobal[i].end) - offset >= rangesSelected2[k].end){
                        let styled = [];
                        if(initials.styledSelectionsGlobal.length > 0) styled = initials.styledSelectionsGlobal.filter(v=>parseInt(v.start) - offset <= rangesSelected2[k].start && parseInt(v.end) - offset >= rangesSelected2[k].end);
                        if(remote === false){
                          arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, textShadowColor: (styled&&styled.length > 0?styled[0].highlighter:null), textShadowOffset: (styled&&styled.length > 0?tso:null), textShadowRadius: (styled&&styled.length > 0?tsr:null), backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?colors.decor[11]:colors.decor[11], borderBottomWidth: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?bbw:null, borderBottomStyle: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?bbs:null, textDecorationLine: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?'underline':null, textDecorationColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?colors.primary[3]:null, fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment });// ContentBreakDown Style
                          // arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress});
                          // arrayObjGapsCommented[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                        }else{
                          arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, textShadowColor: (styled&&styled.length > 0?styled[0].highlighter.backgroundColor:null), textShadowOffset: (styled&&styled.length > 0?tso:null), textShadowRadius: (styled&&styled.length > 0?tsr:null), backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?colors.decor[11]:colors.decor[11], borderBottomWidth: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?bbw:null, borderBottomStyle: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?bbs:null, textDecorationLine: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?'underline':null, textDecorationColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?colors.primary[3]:null, fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment });// ContentBreakDown Style
                          // arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress});
                          // arrayObjGapsCommented[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                        }
                      }
                    }else{
                      if(rangesSelected2[k].type === 'tag'){
                        
                      }
                    }
                  }
                  // arrayObjGapsStyled.push(...ContentBreakDown('matches', '', rangesSelected2[i], parseInt(rangesSelected2[i].start), parseInt(rangesSelected2[i].end), offset, i, details, initials.content.toString()))
                }
                for(let k=rangesSelected2.length-1;k>-1;k--){
                  // let filter = initials.styledSelectionsGlobal.filter(v=>v.start <= rangesStyled2[k].start && v.end >= rangesStyled2[k].end);
                  for(let i=initials.commentedSelectionsGlobal.length-1;i>-1;i--){
                    if(arrayObjGapsCommented.findIndex(v=>v.start===rangesSelected2[k].start && v.end===rangesSelected2[k].end) === -1){
                      if(rangesSelected2[k].type !== 'tag' && rangesSelected2[k].type !== 'nongap'){
                        let styled = [];
                        if(initials.styledSelectionsGlobal.length > 0) styled = initials.styledSelectionsGlobal.filter(v=>parseInt(v.start) - offset <= rangesSelected2[k].start && parseInt(v.end) - offset >= rangesSelected2[k].end);
                        if(remote === false){
                          arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null, backgroundColor: (styled&&styled.length > 0?styled[0].highlighter:null), textShadowColor: (styled&&styled.length > 0?styled[0].highlighter:null), textShadowOffset: (styled&&styled.length > 0?tso:null), textShadowRadius: (styled&&styled.length > 0?tsr:null)}, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment });
                          // rangesCommented2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                        }else{
                          arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null, backgroundColor: (styled&&styled.length > 0?styled[0].highlighter.backgroundColor:null), textShadowColor: (styled&&styled.length > 0?styled[0].highlighter.backgroundColor:null), textShadowOffset: (styled&&styled.length > 0?tso:null), textShadowRadius: (styled&&styled.length > 0?tsr:null)}, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment});
                          // rangesCommented2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                        }
                      }else{
                        // if(rangesSelected2[k].type === 'tag'){
                          if(remote === false){
                            arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment });
                            // rangesCommented2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }else{
                            arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment});
                            // rangesCommented2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }

                          // if(remote === false){
                          //   arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.decor[11]:colors.decor[11], borderBottomWidth: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing, marginBottom: 10, paddingHorizontal: 5 }, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment });// ContentBreakDown Style
                          // }else{
                          //   arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.decor[11]:colors.decor[11], borderBottomWidth: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing, marginBottom: 10, paddingHorizontal: 5 }, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment });// ContentBreakDown Style
                          // }
                        // }
                      }
                    }
                  }
                  // arrayObjGapsStyled.push(...ContentBreakDown('matches', '', rangesSelected2[i], parseInt(rangesSelected2[i].start), parseInt(rangesSelected2[i].end), offset, i, details, initials.content.toString()))
                }
                }catch(err){
                  alert(err);
                  for(let k=rangesSelected2.length-1;k>-1;k--){
                    // let filter = initials.styledSelectionsGlobal.filter(v=>v.start <= rangesStyled2[k].start && v.end >= rangesStyled2[k].end);
                    for(let i=initials.commentedSelectionsGlobal.length-1;i>-1;i--){
                      if(rangesSelected2[k].type !== 'tag' && rangesSelected2[k].type !== 'nongap'){
                        if(parseInt(initials.commentedSelectionsGlobal[i].start) - offset <= rangesSelected2[k].start && parseInt(initials.commentedSelectionsGlobal[i].end) - offset >= rangesSelected2[k].end){
                          if(remote === false){
                            arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?colors.decor[11]:colors.decor[11], borderBottomWidth: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?bbw:null, borderBottomStyle: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?bbs:null, textDecorationLine: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?'underline':null, textDecorationColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?colors.primary[3]:null, fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment });// ContentBreakDown Style
                            // arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress});
                            // arrayObjGapsCommented[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }else{
                            arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?colors.decor[11]:colors.decor[11], borderBottomWidth: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?bbw:null, borderBottomStyle: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?bbs:null, textDecorationLine: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?'underline':null, textDecorationColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: initials.commentedSelectionsGlobal[i].isStyledTags !== undefined?initials.commentedSelectionsGlobal[i].isStyledTags:null})?colors.primary[3]:null, fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment });// ContentBreakDown Style
                            // arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: rangesSelected2[k].onPress});
                            // arrayObjGapsCommented[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }
                        }
                      }else{
                        if(rangesSelected2[k].type === 'tag'){
                        
                        }
                      }
                    }
                    // arrayObjGapsStyled.push(...ContentBreakDown('matches', '', rangesSelected2[i], parseInt(rangesSelected2[i].start), parseInt(rangesSelected2[i].end), offset, i, details, initials.content.toString()))
                  }
                  for(let k=rangesSelected2.length-1;k>-1;k--){
                    // let filter = initials.styledSelectionsGlobal.filter(v=>v.start <= rangesStyled2[k].start && v.end >= rangesStyled2[k].end);
                    for(let i=initials.commentedSelectionsGlobal.length-1;i>-1;i--){
                      if(arrayObjGapsCommented.findIndex(v=>v.start===rangesSelected2[k].start && v.end===rangesSelected2[k].end) === -1){
                        if(rangesSelected2[k].type !== 'tag' && rangesSelected2[k].type !== 'nongap'){
                          if(remote === false){
                            arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment });
                            // rangesCommented2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }else{
                            arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment});
                            // rangesCommented2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                          }
                        }else{
                          // if(rangesSelected2[k].type === 'tag'){
                            if(remote === false){
                              arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment });
                              // rangesCommented2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                            }else{
                              arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: {...rangesSelected2[k].style, backgroundColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?rangesSelected2[k].backgroundColor:rangesSelected2[k].backgroundColor, borderBottomWidth: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbw:null, borderBottomStyle: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?bbs:null, textDecorationLine: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?'underline':null, textDecorationColor: rangesSelected2[k].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset, {isStyledTags: rangesSelected2[k].isStyledTags !== undefined?rangesSelected2[k].isStyledTags:null})?colors.primary[3]:null}, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment});
                              // rangesCommented2[k].style = { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing };
                            }

                            // if(remote === false){
                            //   arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.decor[11]:colors.decor[11], borderBottomWidth: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing, marginBottom: 10, paddingHorizontal: 5 }, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment });// ContentBreakDown Style
                            // }else{
                            //   arrayObjGapsCommented.push({ start: rangesSelected2[k].start, end: rangesSelected2[k].end, type: rangesSelected2[k].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.decor[11]:colors.decor[11], borderBottomWidth: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbw:null, borderBottomStyle: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?bbs:null, textDecorationLine: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?'underline':null, textDecorationColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:isSelected(rangesSelected2[k].start + offset, rangesSelected2[k].end + offset)?colors.primary[3]:null, fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?initials.isStyledTags?fsTag2:fsTag:fs, lineHeight: lineHeight, letterSpacing: letterSpacing, marginBottom: 10, paddingHorizontal: 5 }, onPress: rangesSelected2[k].onPress, onLongPress: ()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment });// ContentBreakDown Style
                            // }
                          // }
                        }
                      }
                    }
                    // arrayObjGapsStyled.push(...ContentBreakDown('matches', '', rangesSelected2[i], parseInt(rangesSelected2[i].start), parseInt(rangesSelected2[i].end), offset, i, details, initials.content.toString()))
                  }
                }
                //add styles here using text shadow
                let overall;
                if(arrayObjCommented.lenght>0 || arrayObjGapsCommented.length>0){
                  overall = [...arrayObjCommented, ...arrayObjGapsCommented].sort(compareFn);
                }else{
                  //initialization
                  let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                  overall = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                  // if(!(rangesCommented[0]&&rangesCommented[0].type!=='initialize')) setRangesCommented([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                }
                
                //retrieve and include actual content
                for(let i = 0; i < overall.length; i++){
                  // overall[i].id = i;
                  overall[i].view = 'Commented';
                  overall[i].viewUsed = '';
                  overall[i].id = item.id;
                  overall[i].name = item.name;
                  overall[i].title = item.title;
                  overall[i].category = item.category;
                  overall[i].chapter = options.chapter;
                  overall[i].dataCounter = initials.dataCounter;
                  overall[i].index = i;
                  overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                  overall[i].component = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>
                  overall[i].sentence1 = overall[i].sentence;//make a copy
                  overall[i].start1 = overall[i].start;//make a copy
                  overall[i].end1 = overall[i].end;//make a copy
                  overall[i].component1 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence1}</Text>
                  if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end; overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>}
                  if(overall[i].type !== 'tag'){
                    if(overall[i].type !== 'nongap'){
                      if(overall[i+1]){
                        if(overall[i+1].type !== 'tag'){
                          overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                          overall[i].start2 = overall[i].start;
                          overall[i].end2 = overall[i+1].end;
                          overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence2}</Text>
                          overall[i+1].sentence2 = '';
                        }
                      }
                    }
                  }else{
                    overall[i].sentence3 = '';
                    overall[i].start3 = overall[i].end;
                    overall[i].end3 = overall[i].end;
                    overall[i].component3 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence3}</Text>
                    overall[i].sentence4 = overall[i].sentence;
                    overall[i].start4 = overall[i].start;
                    overall[i].end4 = overall[i].end;
                    overall[i].component4 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence4}</Text>
                    for(let j = i; j < overall.length; j++){
                      if(overall[j+1]){
                        if(overall[j+1].type !== 'tag'){
                          overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                          overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                          overall[i].start3 = overall[i].end;
                          overall[i].end3 = overall[j+1].end;
                          overall[i].component3 = <Text>{overall[i].component3}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                          overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                          overall[i].start4 = overall[i].start;
                          overall[i].end4 = overall[j+1].end;
                          overall[i].component4 = <Text>{overall[i].component4}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                        }else{
                          break;
                        }
                      }
                    }
                  }
                }
                initials.rangesCommented2 = overall;
                rangesCommented2 = overall;
                setRangesCommented(overall);

              }else{// !initials.useSelectionForAll
                // for(let i=commentedSelections.length-1;i>-1;i--){
                //   let nodeWithSelectionObj = getNodeWithSelection(commentedSelections[i].start, commentedSelections[i].end, p);
                //   // console.log(nodeWithSelectionObj)
                //   let range = new Range();
                //   range.setStart(nodeWithSelectionObj.node, nodeWithSelectionObj.start);
                //   range.setEnd(nodeWithSelectionObj.node, nodeWithSelectionObj.end);
                //   styleSelected(range, {}, commentedSelections[i].comment);
                // }
                
                // alert('commentedSelections:'+JSON.stringify(commentedSelections));
                let offset
                for(let i=initials.commentedSelectionsGlobal.length-1;i>-1;i--){
                  // if(commentedSelections[i].title == sObj.title && parseInt(commentedSelections[i].chapter) == options.chapter && parseInt(commentedSelections[i].paragraph) == options.paragraph){
                  // offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, parseInt(initials.commentedSelectionsGlobal[i].start)).offset;
                  // offset = getChapterOrParagraph('', data.chapters, options.chapter, data.paragraphs, options.paragraph, (parseInt(initials.commentedSelectionsGlobal[i].start) - parseInt(chapters[options.chapter]))).offset;
                  offset = chapt;
                  if(remote === false){
                    // arrayObjCommented.push({ start: parseInt(commentedSelections[i].start)-offset, end: parseInt(commentedSelections[i].end)-offset, style: { backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(JSON.parse(commentedSelections[i].comment).comment), comment: JSON.parse(commentedSelections[i].comment).comment })
                    // arrayObjCommented.push({ start: parseInt(commentedSelections[i].start)-offset, end: parseInt(commentedSelections[i].end)-offset, style: { backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(commentedSelections[i].comment.comment), comment: commentedSelections[i].comment.comment })
                    arrayObjCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].start)-offset, end: parseInt(initials.commentedSelectionsGlobal[i].end)-offset, type: initials.commentedSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: initials.commentedSelectionsGlobal[i].type==='tag'?null:()=>alert(initials.commentedSelectionsGlobal[i].comment), comment: initials.commentedSelectionsGlobal[i].comment })
                  }else{
                    arrayObjCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].start)-offset, end: parseInt(initials.commentedSelectionsGlobal[i].end)-offset, type: initials.commentedSelectionsGlobal[i].type, style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: initials.commentedSelectionsGlobal[i].type==='tag'?tagColor:nonTagColor, backgroundColor: initials.commentedSelectionsGlobal[i].type==='tag'?null:colors.decor[11], fontSize: initials.commentedSelectionsGlobal[i].type==='tag'?fsBig:fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: initials.commentedSelectionsGlobal[i].type==='tag'?null:()=>alert(initials.commentedSelectionsGlobal[i].comment.comment), comment: initials.commentedSelectionsGlobal[i].comment.comment})
                  }
                  //previous color to the gaps was: color: '#e3e3e3', 
                  if(i !== 0 && i !== (initials.commentedSelectionsGlobal.length-1) && parseInt(initials.commentedSelectionsGlobal[i].end) + 1 <= parseInt(initials.commentedSelectionsGlobal[i+1].start)) arrayObjGapsCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].end)-offset, end: parseInt(initials.commentedSelectionsGlobal[i+1].start)-offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  if(i === 0 && parseInt(initials.commentedSelectionsGlobal[i].start)-offset - 1 >= 0) arrayObjGapsCommented.push({ start: 0, end: parseInt(initials.commentedSelectionsGlobal[i].start) - offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  if(i === 0 && initials.commentedSelectionsGlobal[i+1] && parseInt(initials.commentedSelectionsGlobal[i].end) + 1 <= parseInt(initials.commentedSelectionsGlobal[i+1].start)) arrayObjGapsCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].end) - offset, end: parseInt(initials.commentedSelectionsGlobal[i+1].start) - offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})// recently added
                  if(i === (initials.commentedSelectionsGlobal.length-1) && parseInt(initials.commentedSelectionsGlobal[i].end) - offset + 1 <= details.length -1) arrayObjGapsCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i].end)-offset, end: details.length -1, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})
                  if(i === (initials.commentedSelectionsGlobal.length-1) && initials.commentedSelectionsGlobal[i-1] && parseInt(initials.commentedSelectionsGlobal[i-1].end) + 1 <= parseInt(initials.commentedSelectionsGlobal[i].start) && (parseInt(initials.commentedSelectionsGlobal[i-1].end)) > (parseInt(initials.commentedSelectionsGlobal[i].start))) arrayObjGapsCommented.push({ start: parseInt(initials.commentedSelectionsGlobal[i-1].end) - offset, end: parseInt(initials.commentedSelectionsGlobal[i].start) - offset, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }})//recently added. expand to check duplicates
                  // styleSelected(range, styledSelections[i].highlighter, {});
                  // }
                }
                // alert('arrayObjCommented:'+JSON.stringify(arrayObjCommented));
                // alert('arrayObjGapsCommented:'+JSON.stringify(arrayObjGapsCommented));
                let overall;
                if(arrayObjCommented.lenght>0 || arrayObjGapsCommented.length>0){
                  overall = [...arrayObjCommented, ...arrayObjGapsCommented].sort(compareFn);
                }else{
                  //initialization
                  let range = { start: 0, end: details.toString().length, type: '', style: { fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: nonTagColor, backgroundColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?null:null, borderBottomWidth: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbw:null, borderBottomStyle: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?bbs:null, textDecorationLine: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?'underline':null, textDecorationColor: isSelected(0 + offset, details.toString().length + offset, {isStyledTags: false})?colors.primary[3]:null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isStyledTags: false, isGap: true, index: 0}, 0)};
                  overall = [...ContentBreakDown('', '', range, 0, details.toString().length, offset, 0, details, initials.content.toString())].sort(compareFn);
                  // if(!(rangesCommented[0]&&rangesCommented[0].type!=='initialize')) setRangesCommented([{start: 0, end: details.toString().length, type: 'initialize', style: range.style, onPress: (e)=>handleSelectionChange2Other(e, initials.content.toString(), {start: 0 + offset, end: details.toString().length + offset, isGap: true, index: 0}, 0)}]);
                }
                
                //retrieve and include actual content
                for(let i = 0; i < overall.length; i++){
                  // overall[i].id = i;
                  overall[i].view = 'Commented';
                  overall[i].viewUsed = '';
                  overall[i].id = item.id;
                  overall[i].name = item.name;
                  overall[i].title = item.title;
                  overall[i].category = item.category;
                  overall[i].chapter = options.chapter;
                  overall[i].dataCounter = initials.dataCounter;
                  overall[i].index = i;
                  overall[i].sentence = detailsReduced.toString().slice(overall[i].start, overall[i].end);
                  overall[i].component = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>
                  overall[i].sentence1 = overall[i].sentence;//make a copy
                  overall[i].start1 = overall[i].start;//make a copy
                  overall[i].end1 = overall[i].end;//make a copy
                  overall[i].component1 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence1}</Text>
                  if(!overall[i].sentence2){overall[i].sentence2 = overall[i].sentence; overall[i].start2 = overall[i].start; overall[i].end2 = overall[i].end; overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence}</Text>}
                  if(overall[i].type !== 'tag'){
                    if(overall[i].type !== 'nongap'){
                      if(overall[i+1]){
                        if(overall[i+1].type !== 'tag'){
                          overall[i].sentence2 = overall[i].sentence2 + detailsReduced.toString().slice(overall[i+1].start, overall[i+1].end);
                          overall[i].start2 = overall[i].start;
                          overall[i].end2 = overall[i+1].end;
                          overall[i].component2 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence2}</Text>
                          overall[i+1].sentence2 = '';
                        }
                      }
                    }
                  }else{
                    overall[i].sentence3 = '';
                    overall[i].start3 = overall[i].end;
                    overall[i].end3 = overall[i].end;
                    overall[i].component3 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence3}</Text>
                    overall[i].sentence4 = overall[i].sentence;
                    overall[i].start4 = overall[i].start;
                    overall[i].end4 = overall[i].end;
                    overall[i].component4 = <Text style={overall[i].style} onPress={overall[i].onPress}>{overall[i].sentence4}</Text>
                    for(let j = i; j < overall.length; j++){
                      if(overall[j+1]){
                        if(overall[j+1].type !== 'tag'){
                          overall[i].style2 = overall[j+1].style;//for sentence 2 & 3
                          overall[i].sentence3 = overall[i].sentence3 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                          overall[i].start3 = overall[i].end;
                          overall[i].end3 = overall[j+1].end;
                          overall[i].component3 = <Text>{overall[i].component3}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                          overall[i].sentence4 = overall[i].sentence4 + detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end);
                          overall[i].start4 = overall[i].start;
                          overall[i].end4 = overall[j+1].end;
                          overall[i].component4 = <Text>{overall[i].component4}<Text style={overall[j+1].style} onPress={overall[j+1].onPress}>{detailsReduced.toString().slice(overall[j+1].start, overall[j+1].end)}</Text></Text>
                        }else{
                          break;
                        }
                      }
                    }
                  }
                }
                initials.rangesCommented2 = overall;
                rangesCommented2 = overall;
                setRangesCommented(overall);

                // let arrayObj =[];
                // let arrayObjGaps =[];
                // for(let i=commentedSelections.length-1;i>-1;i--){
                //   arrayObj.push({ start: commentedSelections[i].start, end: commentedSelections[i].end, style: { backgroundColor: '#b3f2cd', fontSize: fs }})
                //   if(i === 0){
                //     if(commentedSelections[i].start - 1 > 0){
                //       arrayObjGaps.push({ start: 0, end: commentedSelections[i].start, style: { fontSize: fs }})
                //     }
                //   }else{
                //     if(i === (commentedSelections.length-1)){
                //       if(commentedSelections[i].end + 1 < data.details.length){
                //         arrayObjGaps.push({ start: commentedSelections[i].end+1, end: data.details.length, style: { fontSize: fs }})
                //       }
                //     }else{
                //       if(commentedSelections[i].end + 1 < commentedSelections[i+1].start){
                //         arrayObjGaps.push({ start: commentedSelections[i].end+1, end: commentedSelections[i+1].start, style: { fontSize: fs }})
                        

                //       }
                //     }
                //   }
                  
                //   // styleSelected(range, styledSelections[i].highlighter, {});
                // }
              }
            // }
            // }

            //code for combined styled and commendted selection
            // let arrayObjCombined =[];
            // let arrayObjGapsCombined =[];
            // if(!formatting1){
            // arrayObjCombined = arrayObjStyled;
            // // arrayObjGapsCombined = arrayObjGapsStyled;
            // for(let i = 0; i < arrayObjCommented.length; i++){
            //   for(let j = 0; j < arrayObjGapsStyled.length; j++){
            //     if(arrayObjCommented[i].start > arrayObjGapsStyled[j].start){

            //       if(arrayObjCommented[i].start <= arrayObjGapsStyled[j].end){

            //         if(arrayObjCommented[i].end <= arrayObjGapsStyled[j].end){
            //           arrayObjCombined.push({ start: arrayObjCommented[i].start, end: arrayObjCommented[i].end, style: { fontFamily: customFontFamily, backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(arrayObjCommented[i].comment)});
            //           arrayObjGapsCombined.push({ start: arrayObjGapsStyled[j].start, end: arrayObjCommented[i].start, style: { fontFamily: customFontFamily, fontSize: fs } });
            //           arrayObjGapsCombined.push({ start: arrayObjCommented[i].end, end: arrayObjGapsStyled[j].end, style: { fontFamily: customFontFamily, fontSize: fs } });
            //         }else{
            //           // arrayObjCombined.push({ start: arrayObjCommented[i].start, end: arrayObjGapsStyled[j].end, style: { fontFamily: customFontFamily, backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(arrayObjCommented[i].comment)});
            //           // arrayObjCombined.push({ start: arrayObjGapsStyled[j].end, end: arrayObjCommented[i].end, style: { fontFamily: customFontFamily, backgroundColor: '#c4f2ce', fontSize: fs }, onPress: ()=>alert(arrayObjCommented[i].comment)});//not part. remove it but think twice
            //         }

            //       }else{
            //         arrayObjGapsCombined.push({ start: arrayObjGapsStyled[j].start, end: arrayObjGapsStyled[j].end, style: { fontFamily: customFontFamily, fontSize: fs } });
            //       }
            //     }else{
                  
            //     }
            //   }
            // }
            // }
            // if(arrayObjCombined.lenght>0 || arrayObjGapsCombined.length>0) setRangesCombined([...arrayObjCombined, ...arrayObjGapsCombined]);

            rangesSelected2Partial = rangesSelected2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
            rangesMatched2Partial = rangesMatched2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
            rangesStyled2Partial = rangesStyled2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
            rangesCommented2Partial = rangesCommented2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
            options.view.toLowerCase()==='selected'?rangesDataPartial = rangesSelected2Partial:(obj&&obj.length>0&&options.view.toLowerCase()==='matches'?rangesDataPartial = rangesMatched2Partial:(options.view.toLowerCase()!=='commented'?rangesDataPartial = rangesStyled2Partial:rangesDataPartial = rangesCommented2Partial))

            if(!initials.useScrollView){//flatList
              initials.sentenceToUse = 3;
              rangesSelected2Refined = rangesSelected2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
              rangesMatched2Refined = rangesMatched2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
              // rangesMatched2Refined = rangesMatched2;
              rangesStyled2Refined = rangesStyled2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
              rangesCommented2Refined = rangesCommented2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});

              // options.view.toLowerCase()==='selected'?rangesData = rangesSelected2.filter(v=>v.type==='tag'):(obj&&obj.length>0&&options.view.toLowerCase()==='matches'?rangesData = rangesMatched2.filter(v=>v.type==='tag'):(options.view.toLowerCase()!=='commented'?rangesData = rangesStyled2.filter(v=>v.type==='tag'):rangesData = rangesCommented2.filter(v=>v.type==='tag')))
              options.view.toLowerCase()==='selected'?rangesData = rangesSelected2Refined:(obj&&obj.length>0&&options.view.toLowerCase()==='matches'?rangesData = rangesMatched2Refined:(options.view.toLowerCase()!=='commented'?rangesData = rangesStyled2Refined:rangesData = rangesCommented2Refined))
              
              // setFlatListData([...flatListData, rangesData[initials.dataCounter]]);
              // initials.dataCounter = 1;
              if(initials.isContentPartialIncrement){
                initials.flatListData = [rangesData[0], rangesData[initials.dataCounter]];
                setFlatListData([rangesData[0], rangesData[initials.dataCounter]]);
              }else{
                initials.flatListData = [rangesData[0], rangesData[initials.dataCounter]];
                setFlatListData([rangesData[0], rangesData[initials.dataCounter]]);
              }
              
            }else{//scrollView
              if(initials.sentenceToUse === 3 || initials.sentenceToUse === 4) initials.sentenceToUse = 1;

              if(initials.sentenceToUse === 1){
                rangesSelected2Refined = rangesSelected2;
                rangesMatched2Refined = rangesMatched2;
                rangesStyled2Refined = rangesStyled2;
                rangesCommented2Refined = rangesCommented2;
  
              }else{
                if(initials.sentenceToUse === 2){
                  rangesSelected2Refined = rangesSelected2.filter(v=>v.type!=='nongap').map(v=>{/*v.sentence = v.sentence2; v.end = v.end2;*/ return v;});
                  rangesMatched2Refined = rangesMatched2.filter(v=>v.type!=='nongap').map(v=>{/*v.sentence = v.sentence2; v.end = v.end2;*/ return v;});
                  rangesStyled2Refined = rangesStyled2.filter(v=>v.type!=='nongap').map(v=>{/*v.sentence = v.sentence2; v.end = v.end2;*/ return v;});
                  rangesCommented2Refined = rangesCommented2.filter(v=>v.type!=='nongap').map(v=>{/*v.sentence = v.sentence2; v.end = v.end2;*/ return v;});
  
                }else{
                  if(initials.sentenceToUse === 3){
                    rangesSelected2Refined = rangesSelected2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
                    rangesMatched2Refined = rangesMatched2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
                    rangesStyled2Refined = rangesStyled2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
                    rangesCommented2Refined = rangesCommented2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence3; v.end = v.end3;*/ return v;});
  
                  }else{
                    if(initials.sentenceToUse === 4){
                      rangesSelected2Refined = rangesSelected2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence4; v.end = v.end4; v.start = v.start4;*/ return v;});
                      rangesMatched2Refined = rangesMatched2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence4; v.end = v.end4; v.start = v.start4;*/ return v;});
                      rangesStyled2Refined = rangesStyled2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence4; v.end = v.end4; v.start = v.start4;*/ return v;});
                      rangesCommented2Refined = rangesCommented2.filter(v=>v.type==='tag').map(v=>{/*v.sentence = v.sentence4; v.end = v.end4; v.start = v.start4;*/ return v;});
                      
                    }
                  }
                }
              }
              // options.view.toLowerCase()==='selected'?rangesData = rangesSelected2.filter(v=>v.type==='tag'):(obj&&obj.length>0&&options.view.toLowerCase()==='matches'?rangesData = rangesMatched2.filter(v=>v.type==='tag'):(options.view.toLowerCase()!=='commented'?rangesData = rangesStyled2.filter(v=>v.type==='tag'):rangesData = rangesCommented2.filter(v=>v.type==='tag')))
              options.view.toLowerCase()==='selected'?rangesData = rangesSelected2Refined:(obj&&obj.length>0&&options.view.toLowerCase()==='matches'?rangesData = rangesMatched2Refined:(options.view.toLowerCase()!=='commented'?rangesData = rangesStyled2Refined:rangesData = rangesCommented2Refined))

              if(initials.isContentPartial){
                if(options.view.toLowerCase() === 'matches'){
                  if(options.from&&options.from.toLowerCase() === 'search') {
                    initials.dataCounter = options.chapterParagraphIndex + 1;//by default it is 1 meaning the second tag or first paragraph
                    // if(options.start !== 0 && options.end !== 0) initials.dataCounter = rangesDataPartial.findLastIndex(v=>v.start4 <= options.start);
                    // alert('initials.dataCounter in selectText: ' + initials.dataCounter);
                    if(initials.dataCounter === -1) initials.dataCounter = 1;
                  }else{
                    // let dataCounter = rangesDataPartial.findLastIndex(v=>v.start4 <= options.start);
                    // handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null});
                  }
                }
                // initials.dataCounter = 1;
                // console.log('----rangesDataPartial----');console.log(rangesDataPartial);
                let partial;
                if(initials.isContentPartialIncrement){
                  partial = rangesData.filter(v=>v.start >= rangesDataPartial[0].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
                }else{
                  partial = rangesData.filter(v=>v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
                  // if(initials.dataCounter === 1){
                  //   partial = rangesData.filter(v=>(v.start >= rangesDataPartial[0].start4 && v.start < rangesDataPartial[1].end4) || (v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4));
                  // }else{
                  //   partial = rangesData.filter(v=>v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
                  // }
                }
                initials.scrollViewData = partial;
                setScrollViewData(partial);
                
                // initials.scrollViewData = [rangesData[0], rangesData[1]];
                // setScrollViewData([rangesData[0], rangesData[1]]);
              }else{
                // initials.dataCounter = 1;
                initials.scrollViewData = rangesData;
                setScrollViewData(rangesData);
              }
            }

            console.log('------selectText----------:' + initials.displayContentChange);
            console.log('selectText initials.dataCounter: ' + initials.dataCounter);
            // console.log(rangesStyled2);
            // console.log(rangesData);
            console.log(initials.scrollViewData);
            // console.log(flatListData);
            console.log(rangesDataPartial);

            // console.log(ranges2);
            // console.log(rangesSelected2);
            // console.log(initials.rangesSelected2);
            // console.log(rangesMatched2);
            // console.log(obj);
            // console.log(initials.notes);
            // console.log(initials.notesAll);
            
            details = detailsReduced;
            initials.content = details;
            handleSetGlobal({ content: details });//was previously not here
            setContent(details);
            // initials.loading = false;
            // setLoading(false);
          }
          
          // determine position within current chapter selected
          if(options.view.toLowerCase() === 'matches'){
            if(options.from&&options.from.toLowerCase() === 'search') {
              let offset = parseInt(item.chapters.split(',')[options.chapter]);
              
              let ranges2;
              ranges2 = rangesMatched2;
              // if(initials.useScrollView){ranges2 = initials.scrollViewData;}else{ranges2 = initials.flatListData;};

              if(matches&&matches.length>0&&obj.length>0&&ranges2.length>0){
                let matchesIndex = matches.findIndex(match=>match.start-parseInt(chapters[options.chapter]) === obj[0].start);
                if(matchesIndex === -1) matchesIndex = 0;
                // console.log('matchesIndex: ' + matchesIndex);
                let positionDiff = (position - matches[matchesIndex].position) < 0?position:position - matches[matchesIndex].position;
                // let positionDiff = position - (matches[matchesIndex].position - matches[options.chapter].position);
                // let objIndex = obj.findIndex(match=>match.start === matches[matchesIndex].start-parseInt(chapters[options.chapter]));
                // if(objIndex === -1) objIndex = 0;
                // console.log('positionDiff: ' + positionDiff);
                let actualIndex = ranges2.findLastIndex((item)=>(item.start <= options.start - parseInt(chapters[options.chapter]))); 
                // let actualIndex = ranges2.findLastIndex((item)=>(item.start===options.start-parseInt(chapters[options.chapter]) || item.end===options.end-parseInt(chapters[options.chapter]))); 
                let dataCounter = rangesDataPartial.findLastIndex(v=>v.start4 <= parseInt(options.start));
                // handleDataCounter({direction: 0, dataCounter: dataCounter, startIndex: null, endIndex: null}); 
                position = actualIndex;//positionDiff
                options.position = actualIndex;//positionDiff
                scrollToIndex = position;
                // alert('wooooooooooooooo........2......' + ' options.start: ' + options.start + ' options.end: ' + options.end + ' options.position: ' + options.position + ' dataCounter: ' + dataCounter + ' options.chapterParagraphIndex: ' + options.chapterParagraphIndex + ' options.paragraphMatchIndex: ' + options.paragraphMatchIndex);
                // doScroll(1000, {reason: '', from: ''});
                if(remote || (scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 1)){
                // if(remote){
                  // alert('FOUND OOOOOOOO in selectText');
                  options.from = 'Display' + options.view + String(options.chapter) + String(initials.dataCounter);
                  // doScroll(1000, {reason: '', from: ''});
                }
                // options.from = 'Display';
                // options.position = ranges2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
                // if(options.position === -1) options.position = 0;
                // doScroll(1000, {reason: '', from: ''});
                // sObj.displayContentChange = sObj.displayContentChange + 1;
                // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'selectText});
              }
            }else{//options.from.toLowerCase().slice(0,7). should only be triggered by onTextLayout
              if(remote || (scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 1)){
              // if(remote){
                options.from = 'Display' + options.view + String(options.chapter) + String(initials.dataCounter);
                // options.from = options.from + String(initials.dataCounter);
                // alert('selectText options.from: ' + options.from);
              }
            }
          }else{
            if(options.from&&options.from.toLowerCase() === 'search') {
              // if(remote){
                // alert('selectText initials.selectionCounter: ' + initials.selectionCounter + ' initials.dataCounter: ' + initials.dataCounter);
                options.from = 'Display' + options.view + String(options.chapter) + String(initials.dataCounter);
                // doScroll(1000, {reason: '', from: ''});
              // }

              // if(remote || (scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0)){
              //   sObj.displayContentChange = sObj.displayContentChange + 1;
              //   // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'selectText'});
              // }
            }else{//options.from.toLowerCase().slice(0,7). should only be triggered by onTextLayout
              // if(remote){
                options.from = 'Display' + options.view + String(options.chapter) + String(initials.dataCounter);
                // options.from = options.from + String(initials.dataCounter);
                // alert('selectText options.from: ' + options.from);
              // }
            }

            // doScroll(1000, {reason: '', from: ''});
          }

          // console.log('selectText');
          // // console.log(data);
          // console.log(matches);
          // console.log(obj);
          // console.log('position: ' + position);
          // console.log('offset: ' + parseInt(chapters[options.chapter]));
        // }
        
      }else{
        alert('No p (details) in selectText');
      }

      setLoading(false);

    }else{
      alert('No data passed to selectText');
    }
    // console.log('selectText end');
    // console.log(rangesStyled);
    // console.log(rangesStyled2);
    
  }

  const handleOnMouseUp = (e) => {
    // let userSelectedText = props.getUserSelectedText();
    // let range = new Range();
    // range.setStart(userSelectedText.anchorNode, userSelectedText.anchorOffset);
    // range.setEnd(userSelectedText.focusNode, userSelectedText.focusOffset);
    // styleSelected(range, {});
    // // localStorage.setItem('range', range);
  }

  const onFocus = () => {
    selection = {start: selection.start, end: selection.end};
  }
  // const focus = React.useCallback(_.debounce(onFocus,500), [selection]);
  const focus = () => {
    selection.start = 5;
    selection.end = 30;
    // console.log(selection);
    // console.log('first:'+refTextInput.current?.isFocused());
    // refTextInput.current?.focus();
    // console.log('second:'+refTextInput.current?.isFocused());
  }

  const handleSelectionChange = e => {
    selection = e.nativeEvent.selection;
    setSelectionRangeLeft([0, selection.start]);
    setSelectionRangeRight([selection.end, initials.content.toString().length]);

    setSelectionRange([selection.start, selection.end]);
    setSelectionText(initials.content.toString().slice(selection.start, selection.end));
    setSelectionBackgroundColor(colors.secondary[17]);//#b3f2cd//#9da6aa
    // console.log(selectionRange)
  };
  const handleSelectionChange2 = (e, details) => {
    // if(selectionStart === 0 && selectionEnd === 0){
    //   selectionEnd = selectionDifference;
    // }else{
    //   selectionStart = selectionStart + selectionDifference;
    //   selectionEnd = selectionEnd + selectionDifference;
    // };
    // if(selectionStart > initials.content.toString().length) selectionStart = initials.content.toString().length;
    // if(selectionEnd > initials.content.toString().length) selectionEnd = initials.content.toString().length;
    // setSelectionRangeLeft([0, selectionStart]);
    // setSelectionRange([selectionStart, selectionEnd]);
    // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
    // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
    // setSelectionBackgroundColor('#9da6aa');//#b3f2cd

    // if(selection.start === selection.end) selection.end = selection.end + 1;
    touchIndex = {x: e.nativeEvent.layerX, y: e.nativeEvent.layerY};
    // console.log(touchIndex);
    // console.log(scrollToIndexCord);
    // console.log(scrollToIndexCordMain);
    // console.log(linesPerPage);
    // console.log(charactersPerLine);
    // console.log(e.nativeEvent);
    let touchIndexCharacterLength = Math.floor(touchIndex.y/scrollToIndexCord.height) * charactersPerLine;//subtracting charactersPerLine is to compensate for the first empty characters
    touchIndexCharactersOneLinePrevious = touchIndexCharactersOneLine;
    touchIndexCharactersOneLine = Math.floor(touchIndex.x/scrollToIndexCord.width);
    // if(touchIndexCharactersOneLine < 3){
    //   touchIndexCharacterLength = touchIndexCharacterLength - charactersPerLine;
    // }else{
    //   if(touchIndexCharactersOneLine < Math.floor(charactersPerLine / 2)){
    //     touchIndexCharacterLength = touchIndexCharacterLength - Math.floor(charactersPerLine / 2);
    //   }
    // }

    
    // console.log(touchIndexCharactersOneLine - touchIndexCharactersOneLinePrevious);
    if(selection && Object.keys(selection).length === 0){;
      selection = {start: touchIndexCharacterLength, end: touchIndexCharacterLength + touchIndexCharactersOneLine};
    }else{
      if(selection.start >= touchIndexCharacterLength){
        selection.start = touchIndexCharacterLength;// + (touchIndexCharactersOneLine - touchIndexCharactersOneLinePrevious) subtract the difference of touchIndexCharactersOneLine and touchIndexCharactersOneLinePrevious
        if((touchIndexCharactersOneLine - touchIndexCharactersOneLinePrevious) !== 0) selection.start = selection.start + (touchIndexCharactersOneLine - touchIndexCharactersOneLinePrevious);
      }
      if(selection.end <= touchIndexCharacterLength){
        selection.end = touchIndexCharacterLength;//add the difference of touchIndexCharactersOneLine and touchIndexCharactersOneLinePrevious
        if((touchIndexCharactersOneLine - touchIndexCharactersOneLinePrevious) !== 0) selection.end = selection.end + (touchIndexCharactersOneLine - touchIndexCharactersOneLinePrevious);
      }
      if(selection.start < touchIndexCharacterLength && selection.end > touchIndexCharacterLength){
        if(touchIndexCharacterLength - selection.start < selection.end - touchIndexCharacterLength){
          let prev = selection.start;
          selection.start = touchIndexCharacterLength;
          if(selection.start >= selection.end) selection.start = prev;
        }else{
          let prev = selection.end;
          selection.end = touchIndexCharacterLength;
          if(selection.start >= selection.end) selection.end = prev;
        }
        // selection.end = touchIndexCharacterLength;
      }
      if(selection.start >= selection.end) selection = {};
    }

    let start = selection.start;
    let end = selection.end;
    // console.log(selection);
    // console.log(touchIndexCharacterLength);

    //-----this section of code is meant to extend the selection to the second point of touch ahea of the current selection

    //-----

    //-----this section of code was meant to extend the selection to include the regex expression on both sides of the current selection
    // let boundary = 200;
    // // let contentRight = initials.content.toString().slice(end, initials.content.toString().length);
    // let contentLeft = initials.content.toString().slice((start - boundary) < 0?0:start - boundary, start);
    // let contentRight = initials.content.toString().slice(end, (end + boundary) > initials.content.toString().length?initials.content.toString().length:end + boundary);
    
    // // offset = getChapterOrParagraph('', item.chapters, options.chapter, item.paragraphs, options.paragraph, details.slice(0, tag[i].start).length).offset;
    // //\s+[^.!?]*[.!?]
    // //[\\b|\\s|\\n]+?//previous one
    // let matchesObj = matchAllResult('', /\s+[^.!?]*[.!?]/gm, 'exact', '', contentLeft, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    // if(matchesObj.length > 0) start = matchesObj[matchesObj.length-1].end;
    // matchesObj = matchAllResult('', /\s+[^.!?]*[.!?]/gm, 'exact', '', contentRight, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
    // if(matchesObj.length > 0) end = end + matchesObj[0].start;
    // if(selection.start === selection.end){
    //   // selection.start = start;
    //   // selection.end = end;
    // };
    //-----


    // //-----this section of code was meant to avoid selecting a styledSelection though not applicable here on selection for formatting
    // // let filter = styledSelectionsGlobal.filter( (styledSelection) => styledSelection.start<=end || styledSelection.end>=start );
    // // if(filter[0]) removeStyledSelection(filter[0].id)
    // for(let i = 0; i < styledSelectionsGlobal.length; i++){
    //   if(styledSelectionsGlobal[i].end > end && styledSelectionsGlobal[i].start < end) end = styledSelectionsGlobal[i].start;
    //   if(styledSelectionsGlobal[i].start < start && styledSelectionsGlobal[i].end > start) start = styledSelectionsGlobal[i].end;
    // }
    // //-----

    setSelectionRangeLeft([0, start]);
    setSelectionRangeRight([end, initials.content.toString().length]);
    setSelectionRange([start, end]);
    setSelectionText(initials.content.toString().slice(start, end));
    setSelectionBackgroundColor('#9da6aa');//#b3f2cd

  }

  const getSelectedStartToEnd = (selected) => {
    let start;
    let end;
    let startIndex;
    let endIndex;

    for(let k = 0; k < selected.length; k++){
      if(selected[k].selected){
        if(start && end){
          if(start > selected[k].start){
            start = selected[k].start;
            startIndex = k;
          }
          if(end < selected[k].end){
            end = selected[k].end;
            endIndex = k;
          }
        }else{
          start = selected[k].start;
          end = selected[k].end;
          startIndex = k;
          endIndex = k;
        }
      }
    }

    if(!start && !end){
      return {};
    }else{
      return {start, end, startIndex, endIndex, view: options.view, chapter: options.chapter}
    }
  }

  const getTouchIndex = (type, touch) => {
    let k;
    if(type === 'start'){
      k = selected.findIndex(s=>s.start === touch.start);
    }else{
      if(type === 'end'){
        k = selected.findIndex(s=>s.end === touch.end);
      }else{
        if(type === ''){
          k = selected.findIndex(s=>s.start === touch.start && s.end === touch.end);
        }
      }
    }
    return k;
  }

  //section for toggling selected
  // --------- Start of Fake
  const toggleSelected = (selectionOld, touch) => {
    let ranges;
    // ranges = rangesSelected2;//scrollViewData, flatListData
    if(initials.useScrollView){ranges = initials.scrollViewData}else{ranges = initials.flatListData};
    
    let v = selected;
    let vflag = [];//remaining inbetween selections. that is the non gaps selected
    // selectionOld = getSelectedStartToEnd(selected);

    if(selectionOld && Object.keys(selectionOld).length === 0){
      // v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select or deselect
      let k = getTouchIndex('', touch);
      if(k !== -1) v[k].selected = true;
    }else{
      if(selectionOld.start <= touch.start && selectionOld.end >= touch.end){//inbetween
        // || selection.end <= touch.start
        if(touch.start - selectionOld.start === selectionOld.end - touch.end){//equal
          let touchIndex = getTouchIndex('end', touch);
          for(let i = selectionOld.startIndex; i <= touchIndex; i++){
            v[i].selected = false;
          }
        }else{
          if(touch.start - selectionOld.start < selectionOld.end - touch.end){
            // if(isSelected(touch.start, touch.end)){
            //   // console.log(counter++);
            //   // console.log('inbetween selected1');
            //   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//deselect
            // }else{
            //   // console.log(counter++);
            //   // console.log('inbetween not selected1');
            //   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
            // }
            // vflag = selected.filter(s=>selection.start<=s.start && s.end<=touch.start);
            let touchIndex = getTouchIndex('end', touch);
            for(let i = selectionOld.startIndex; i <= touchIndex; i++){
              v[i].selected = false;
            }
          }else{
            if(touch.start - selectionOld.start > selectionOld.end - touch.end){
            // if(selectionOld.start - touch.start > selectionOld.end - touch.end){
              // if(isSelected(touch.start, touch.end)){
              //   // console.log(counter++);
              //   // console.log('inbetween selected2');
              //   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//deselect
              // }else{
              //   // console.log(counter++);
              //   // console.log('inbetween not selected2');
              //   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
              // }
              // vflag = selected.filter(s=>touch.end<=s.start && s.end<=selectionOld.end);
              let touchIndex = getTouchIndex('start', touch);
              if(ranges[touchIndex - 1]){
                if(ranges[touchIndex - 1].type === 'nongap') touchIndex = touchIndex - 1;
              }
              for(let i = touchIndex; i <= selectionOld.endIndex; i++){
                console.log(v[i].selected);
                v[i].selected = false;
              }
              // console.log('touchIndex');
              // console.log(touchIndex)
              // console.log('subsequent touch');
              // console.log('selectionOld:');
              // console.log(selectionOld);
              // console.log('touch:');
              // console.log(touch);
              // console.log('selected:');
              // console.log(v);
            }else{
              // console.log('came inbetween exactly finally for the toggle selected');
              // if(isSelected(touch.start, touch.end)){
              //   // console.log(counter++);
              //   // console.log('inbetween selected3');
              //   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });
              // }else{
              //   // console.log(counter++);
              //   // console.log('inbetween not selected3');
              //   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
              // }
            }
          }
        }
      }else{
        if(selectionOld.start >= touch.end){//outside ends
          // if(isSelected(touch.start, touch.end)){
          //   // console.log(counter++);
          //   // console.log('selected1');
          //   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: selected[i].selected });
          // }else{
          //   // console.log(counter++);
          //   // console.log('not selected1');
          //   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
          // }
          // vflag = selected.filter(s=>touch.end<=s.start && s.end<=selection.start);
          let touchIndex = getTouchIndex('start', touch);
          for(let i = touchIndex; i <= selectionOld.startIndex; i++){
            v[i].selected = true;
          }
        }else{
          // if(selectionOld.end <= touch.start ){//formally touch.end
          //   // || selection.end <= touch.end
          //   if(isSelected(touch.start, touch.end)){
          //     // console.log(counter++);
          //     // console.log('selected2');
          //     v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: selected[i].selected });
          //   }else{
          //     // console.log(counter++);
          //     // console.log('not selected2');
          //     v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
          //   }
          // }
          // vflag = selected.filter(s=>selection.end<=s.start && s.end<=touch.start);
          let touchIndex = getTouchIndex('end', touch);
          for(let i = selectionOld.endIndex; i <= touchIndex; i++){
            v[i].selected = true;
          }
        }
      }
    }
    // console.log('v-----------------------------------');
    // console.log(v);
    selection = getSelectedStartToEnd(v);
    // console.log('----toggleSelected----ranges');
    // console.log(ranges);
    // console.log(selected);
    // console.log(selectedFresh);
    // console.log(touch);
    // console.log(selectionOld);
    // console.log(selection);
    return v;
  }
  // --------- End of Fake

  // --------- Start of Original
  // const toggleSelected = (selectionOld, touch) => {
  //   let v = [];
  //   let vflag = [];
  //   // selectionOld = getSelectedStartToEnd();

  //   // let counter = 0;
  //   // console.log(selected.length);
  //   for(let i = 0; i < selected.length; i++){
  //     // console.log(i);
  //     // if(i === 89){
  //     //   console.log(selected[i]);
  //     //   console.log(touch);
  //     //   console.log(selectionOld);
  //     // }
  //     if(selected[i].start === touch.start && selected[i].end === touch.end){
  //       if(selection && Object.keys(selection).length === 0){
  //         // console.log(counter++);
  //         v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select or deselect
  //       }else{
  //         if(selectionOld.start <= touch.start && selectionOld.end >= touch.end){//inbetween
  //           // || selection.end <= touch.start
  //           if(touch.start - selectionOld.start === selectionOld.end - touch.end){//equal
  //             // console.log(counter++);
  //             v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select or deselect
  //           }else{
  //             if(touch.start - selectionOld.start < selectionOld.end - touch.end){
  //               if(isSelected(touch.start, touch.end)){
  //                 // console.log(counter++);
  //                 // console.log('inbetween selected1');
  //                 v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//deselect
  //               }else{
  //                 // console.log(counter++);
  //                 // console.log('inbetween not selected1');
  //                 v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
  //               }
  //               vflag = selected.filter(s=>selection.start<=s.start && s.end<=touch.start);
  //             }else{
  //               if(touch.start - selectionOld.start > selectionOld.end - touch.end){
  //                 if(isSelected(touch.start, touch.end)){
  //                   // console.log(counter++);
  //                   // console.log('inbetween selected2');
  //                   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//deselect
  //                 }else{
  //                   // console.log(counter++);
  //                   // console.log('inbetween not selected2');
  //                   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
  //                 }
  //                 vflag = selected.filter(s=>touch.end<=s.start && s.end<=selectionOld.end);
  //               }else{
  //                 console.log('came inbetween exactly finally for the toggle selected');
  //                 if(isSelected(touch.start, touch.end)){
  //                   // console.log(counter++);
  //                   // console.log('inbetween selected3');
  //                   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: selected[i].selected });
  //                 }else{
  //                   // console.log(counter++);
  //                   // console.log('inbetween not selected3');
  //                   v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
  //                 }
  //               }
  //             }
  //           }
  //         }else{
  //           if(selectionOld.start >= touch.end){//outside ends
  //             if(isSelected(touch.start, touch.end)){
  //               // console.log(counter++);
  //               // console.log('selected1');
  //               v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: selected[i].selected });
  //             }else{
  //               // console.log(counter++);
  //               // console.log('not selected1');
  //               v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
  //             }
  //             vflag = selected.filter(s=>touch.end<=s.start && s.end<=selection.start);
  //           }else{
  //             if(selectionOld.end <= touch.start ){//formally touch.end
  //               // || selection.end <= touch.end
  //               if(isSelected(touch.start, touch.end)){
  //                 // console.log(counter++);
  //                 // console.log('selected2');
  //                 v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: selected[i].selected });
  //               }else{
  //                 // console.log(counter++);
  //                 // console.log('not selected2');
  //                 v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: !selected[i].selected });//select
  //               }
  //             }
  //             vflag = selected.filter(s=>selection.end<=s.start && s.end<=touch.start);
  //           }
  //         }
  //       }
  //     }else{
  //       // console.log(counter++);
  //       v.push({ start: selected[i].start, end: selected[i].end, isGap: selected[i].isGap, selected: selected[i].selected });
  //     }
  //   }
  //   //clear remaining inbetween selections
  //   if(vflag.length !== 0){
  //     for(let i = 0; i < v.length; i++){
  //       for(let j = 0; j < vflag.length; j++){
  //         if(v[i].start === vflag[j].start && v[i].end === vflag[j].end) v[i].selected = !vflag[j].selected
  //       }
  //     }
  //   }
  //   return v;
  // }
  // --------- End of Original

  const handleSelectionChange2Other = (e, details, touch, index) => {
    let offset = parseInt(item.chapters.split(',')[options.chapter]);

    // ### start of reduced by tags
    if(initials.isStyledTags){        
      let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
      for(let i=0;i<tagP.length;i++){// paragraph tag difference
        if(tagP[i].start < touch.start - offset) diff = diff + 3;
      }
      // console.log('touch');
      // console.log(touch);
      touch.start = touch.start - diff;
      touch.end = touch.end - diff;
      // console.log(touch);
    }
    // ### end of reduced by tags


    console.log('Before running handleSelectionChange2Other------------------');
    console.log(selection);
    console.log(selected);
    // console.log(rangesSelected2);
    // console.log(rangesMatched2);
    // console.log(rangesStyled2);
    // console.log(rangesCommented2);
    // console.log(styledSelectionsGlobal);
    // console.log(e);

    // console.log(touch);
    // console.log(index);
    // console.log(selected);
    // console.log(rangesSelected);

    // console.log(selectedSelectionsGlobal);
    // console.log(selectedSelectionsGapsGlobal);

    // alert('selected: ' + selected.length + ' selectedFresh: ' + selectedFresh.length);
    if(selected.length === 0) selected = [...selectedFresh];

    // initials.measured = true; //setMeasured(initials.measured);
    // sObj.displayContentChange = sObj.displayContentChange + 1;// CAUSES A RE-RENDER. VARIABLES ARE UPDATED TO BE IN SYNC

    let cur = options.view;
    // !options.previousView?(options.previousView = options.view):(!options.view?(options.view = options.previousView):null);
    if(options.view.toLowerCase() === 'matches'){// to make formatting not to take place on Matches
      // if(initials.selectionCounter < 1){
      //   initials.selectionCounter = 1;
      // }else{
      //   initials.selectionCounter = initials.selectionCounter + 1;
      // }
      
      // alert('handleSelectionChange2Other initials.selectionCounter: ' + initials.selectionCounter + ' options.previousView: ' + options.previousView + ' options.view: ' + options.view);
      
      // selection = {};
      // selected = [];
      
      
      
      options.previousView = 'Matches';//Styled
      options.view = 'Styled';
      setCurrentView('Styled');
      handleSelectionChange2Other(e, details, touch, index);

      // let v = 'Styled';
      // handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick('', 'stop', '', initials.content);
      // displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');
      
      // return;
      // setSelectionCounter(initials.selectionCounter);
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSelectionChange2Other'});
      
    }else{

      // --------- Start of Fake
      let v = toggleSelected(selection, touch);
      selected = v;
      // setSelected(v);
      // console.log('handleSelectionChange2Other after toggleSelected run');
      // console.log('selection:');
      // console.log(selection);
      // console.log('touch:');
      // console.log(touch);
      // console.log('selected:');
      // console.log(selected);
      // console.log(v);
      // console.log('rangesSelected2');
      // console.log(rangesSelected2);
      // --------- End of Fake
      
      // --------- Start of Original
      // let v = [];
      // if(selection && Object.keys(selection).length === 0){
      //   v = toggleSelected(selection, touch);
      //   selection = {start: touch.start, end: touch.end};
      // }else{
      //   if(selection.start <= touch.start && selection.end >= touch.end){//inbetween
      //     if(touch.start - selection.start === selection.end - touch.end){//equal
      //       v = toggleSelected(selection, touch);
      //       selection = {};
      //     }else{
      //       if(touch.start - selection.start < selection.end - touch.end){
      //         let prev = selection.start;
      //         v = toggleSelected(selection, touch);
      //         selection.start = touch.start;
      //         // if(selection.start >= selection.end) selection.start = prev;
      //       }else{
      //         if(touch.start - selection.start > selection.end - touch.end){
      //           if(isSelected(touch.start, touch.end)){
      //             v = toggleSelected(selection, touch);
      //             selection.end = touch.start;
      //           }else{
      //             v = toggleSelected(selection, touch);
      //             selection.end = touch.end;
      //           }
      //         }else{
      //           console.log('came inbetween exactly finally for the selection');
      //           if(isSelected(touch.start, touch.end)){
      //             v = toggleSelected(selection, touch);
      //             selection.end = touch.start;
      //           }else{
      //             v = toggleSelected(selection, touch);
      //             selection.end = touch.end;
      //           }
      //         }
      //       }
      //     }
      //   }else{
      //     // if(touch.start - selection.start === selection.end - touch.end){//equal
      //     //   selection = {};
      //     // }else{
      //     //   selection = {start: touch.start, end: touch.end};
      //     // }
      //     if(selection.start >= touch.end){//outside ends
      //       if(isSelected(touch.start, touch.end)){
      //         // v = toggleSelected(selection, touch);
      //         // selection.start = touch.end;
      //       }else{
      //         v = toggleSelected(selection, touch);
      //         selection.start = touch.start;
      //       }
      //     }else{
      //       if(selection.end <= touch.start ){//formally touch.end
      //         if(isSelected(touch.start, touch.end)){
      //           v = toggleSelected(selection, touch);
      //           selection.end = touch.start;
      //         }else{
      //           v = toggleSelected(selection, touch);
      //           selection.end = touch.end;
      //         }
      //       }else{
      //         if(touch.start - selection.start === selection.end - touch.end){//equal
      //           // v = toggleSelected(selection, touch);
      //           // selection = {};
      //         }
      //       }
      //     }
      //   }
      // }
      // --------- End of Original

      // selected = v;
      // handleSetGlobal({selected: v});//recent commentted
      
      // console.log(sObj.selected);
      // console.log('After running handleSelectionChange2Other------------------');
      // console.log(selection);
      // console.log(selected);
      // console.log(rangesSelected2);
      // console.log(rangesMatched2);
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // displayContentChange = displayContentChange + 1;
      // initials.refreshCount = initials.refreshCount + 1;

      let ranges;
      // ranges = rangesMatched2;
      if(initials.useScrollView){ranges = initials.scrollViewData;}else{ranges = initials.flatListData;};

      if(options.view.toLowerCase() === 'selected'){
        options.position = ranges.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
      }else{
        if(options.view.toLowerCase() === 'matches'){
          options.position = ranges.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
        }else{
          if(options.view.toLowerCase() === 'styled'){
            options.position = ranges.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
          }else{
            if(options.view.toLowerCase() === 'commented'){
              options.position = ranges.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
            }
          }
        }
      }
      if(options.position === -1) options.position = 0;
      // doScroll(1000, {reason: '', from: ''});

      setFormatting(true); setFormatting1(true); setCurrentView(options.view);
      
      // alert('it came now...............initials.selectionCounter: ' + initials.selectionCounter);
      // if(options.previousView.toLowerCase() !== 'matches'){// to make formatting not to take place on Matches
        if(initials.selectionCounter < 1){
          initials.selectionCounter = 1;
        }else{
          initials.selectionCounter = initials.selectionCounter + 1;
        }
        // initials.selectionCounter = -1;//to be used to prevent onTextLayout
        // setSelectionCounter(initials.selectionCounter);
        // setSelectionCounter(selectionCounter + 1);
        // sObj.displayContentChange = sObj.displayContentChange + 1;
        selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSelectionChange2Other'});//PRESENTS THE CONTENT AND STYLING
      // }
      selectedIndex = index;

      let start = selection.start;
      let end = selection.end;
      selectionStart = selection.start;
      selectionEnd = selection.end;
      // alert('in it still...............initials.selectionCounter: ' + initials.selectionCounter);
      // setSelectionStart(selection.start);
      // setSelectionEnd(selection.end);
      // setSelectionRangeLeft([0, selectionStart]);
      // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
      // setSelectionRange([selectionStart, selectionEnd]);
      // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
      // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
      
      // if(cur.toLowerCase() === options.view.toLowerCase()){
      //   // setSelectionRangeLeft([0, selectionStart]);
      //   // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
      //   // setSelectionRange([selectionStart, selectionEnd]);
      //   // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
      //   // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
      // }else{
      //   // alert('wooooooooooooooooooooooooooooo in handleTouchIndex2Other');
      //   if(options.view.toLowerCase() === 'selected'){
      //     RunViewComponentsAsync(rangesSelected2, options.view)
      //     .then(r=>{
      //       // console.log('RunSelected');
      //       // console.log(r);
      //       SelectedComponents = r;
      //       // setSelectionRangeLeft([0, selectionStart]);
      //       // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
      //       // setSelectionRange([selectionStart, selectionEnd]);
      //       // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
      //       // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
      //       console.log(options.view + ' - ' + selectionStart + ' - ' + selectionEnd + ' in handleSelectionChange2Other function');
            
      //       let offset = parseInt(item.chapters.split(',')[options.chapter]);
      //       options.position = rangesSelected2.findLastIndex((item)=>item.start + offset===selectionStart || item.end + offset===selectionEnd);
      //       if(options.position === -1) options.position = 0;
      //       doScroll(1000, {reason: '', from: ''});
      //     })
      //     .catch(err=>console.log(err))
      //   }else{
      //     if(options.view.toLowerCase() === 'matches'){
      //       RunViewComponentsAsync(rangesMatched2, options.view)
      //       .then(r=>{
      //         // console.log('RunSelected');
      //         // console.log(r);
      //         MatchesComponents = r;
      //         // setSelectionRangeLeft([0, selectionStart]);
      //         // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
      //         // setSelectionRange([selectionStart, selectionEnd]);
      //         // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
      //         // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
      //         console.log(options.view + ' - ' + selectionStart + ' - ' + selectionEnd + ' in handleSelectionChange2Other function');

      //         let offset = parseInt(item.chapters.split(',')[options.chapter]);
      //         options.position = rangesMatched2.findLastIndex((item)=>item.start + offset <= selectionStart);
      //         // options.position = rangesMatched2.findLastIndex((item)=>item.start + offset===selectionStart || item.end + offset===selectionEnd);
      //         if(options.position === -1) options.position = 0;
      //         doScroll(1000, {reason: '', from: ''});
      //         console.log('offset: ' + offset);
      //       })
      //       .catch(err=>console.log(err))
      //     }else{
      //       if(options.view.toLowerCase() === 'styled'){
      //         // method 1
      //         RunViewComponentsAsync(rangesStyled2, options.view)
      //         .then(r=>{
      //           // console.log('RunSelected');
      //           // console.log(r);
      //           StyledComponents = r;
      //           // setSelectionRangeLeft([0, selectionStart]);
      //           // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
      //           // setSelectionRange([selectionStart, selectionEnd]);
      //           // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
      //           // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
      //           console.log(options.view + ' - ' + selectionStart + ' - ' + selectionEnd + ' in handleSelectionChange2Other function');
                
      //           let offset = parseInt(item.chapters.split(',')[options.chapter]);
      //           options.position = rangesStyled2.findLastIndex((item)=>item.start + offset===selectionStart || item.end + offset===selectionEnd);
      //           if(options.position === -1) options.position = 0;
      //           doScroll(1000, {reason: '', from: ''});
      //           console.log('offset: ' + offset);
      //         })
      //         .catch(err=>console.log(err))

      //         // method 2
      //         // RunViewComponents(rangesStyled2, options.view);
      //         // console.log(options.view + ' - ' + selectionStart + ' - ' + selectionEnd + ' in handleSelectionChange2Other function');
              
      //         // let offset = parseInt(item.chapters.split(',')[options.chapter]);
      //         // options.position = rangesStyled2.findLastIndex((item)=>item.start + offset===selectionStart || item.end + offset===selectionEnd);
      //         // if(options.position === -1) options.position = 0;
      //         // doScroll(1000, {reason: '', from: ''});
      //         // console.log('offset: ' + offset);
      //       }else{
      //         if(options.view.toLowerCase() === 'commented'){
      //           RunViewComponentsAsync(rangesCommented2, options.view)
      //           .then(r=>{
      //             // console.log('RunSelected');
      //             // console.log(r);
      //             CommentedComponents = r;
      //             // setSelectionRangeLeft([0, selectionStart]);
      //             // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
      //             // setSelectionRange([selectionStart, selectionEnd]);
      //             // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
      //             // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
      //             console.log(options.view + ' - ' + selectionStart + ' - ' + selectionEnd + ' in handleSelectionChange2Other function');
                  
      //             let offset = parseInt(item.chapters.split(',')[options.chapter]);
      //             options.position = rangesCommented2.findLastIndex((item)=>item.start + offset===selectionStart || item.end + offset===selectionEnd);
      //             if(options.position === -1) options.position = 0;
      //             doScroll(1000, {reason: '', from: ''});
      //           })
      //           .catch(err=>console.log(err))
      //         }
      //       }
      //     }
      //   }
      // }
      
      // console.log('handleSelectionChange2Other');
      // console.log(rangesSelected);
      // console.log(rangesSelected2);

      // console.log('*********');
      // console.log(touch);
      // console.log(selection);
      // console.log(item.details.slice(selection.start, selection.end));
      // console.log(sObj.selected);


      // selectionStart = selectionStart - selectionDifference;
      // selectionEnd = selectionEnd - selectionDifference;
      // if(selectionStart < 0) selectionStart = 0;
      // if(selectionEnd < 0) selectionEnd = 0;
      // setSelectionRangeLeft([0, selectionStart]);
      // setSelectionRange([selectionStart, selectionEnd]);
      // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
      // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
      // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
    }
  }

  // const handleSelectionChange3 = (e, details) => {
  //   console.log(e.nativeEvent);
  // }

  const handleSelectionChange3 = e => {
    let selection = {start: e.nativeEvent.selection.start, end: e.nativeEvent.selection.end};
    let start = selection.start;
    let end = selection.end;

    // console.log(start);
    // console.log(end);
    //check overlap with tags
    let overlapLoc = [];
    let overlap = 0;
    let extra = 0;
    overlapLoc = overlapLocation(selection, styledSelectionsGlobal, 'tag', 2, '');
    if(overlapLoc.length > 0){
      for(let j=overlapLoc[overlapLoc.length-1].tag.length-1;j>-1;j--){
        overlap = overlap + (overlapLoc[overlapLoc.length-1].tag[j].end - overlapLoc[overlapLoc.length-1].tag[j].start);
        if(overlapLoc[overlapLoc.length-1].tag[j+1]){
          // console.log(overlapLoc[overlapLoc.length-1].tag[j+1]);
          // console.log(overlapLoc[overlapLoc.length-1].tag[j]);
          // console.log(overlapLoc[overlapLoc.length-1].tag[j].start + ' - ' + overlapLoc[overlapLoc.length-1].tag[j+1].end);
          extra = extra + (overlapLoc[overlapLoc.length-1].tag[j].start - overlapLoc[overlapLoc.length-1].tag[j+1].end);
        }
      }
      if(overlapLoc[overlapLoc.length-1].tag.length === 1 || extra === 0) extra = overlapLoc[overlapLoc.length-1].tag[0].start - selection.start;
      // console.log(overlap + '-' + extra);
      // extra = overlapLoc[overlapLoc.length-1].tag[0].start - styledSelectionsGlobal[i].start;
      // styledSelectionsGlobal[i].start = overlapLoc[overlapLoc.length-1].tag[0].end;
      selection.start = selection.start + overlap + extra;
      start = selection.start;
      // selection.overlapLoc = overlapLoc;
      // selection.overlap = overlap;
      // selection.extra = extra;
    }
    // console.log(start);
    // console.log(end);
    
    setSelectionRangeLeft([0, start]);
    setSelectionRangeRight([end, initials.content.toString().length]);
    setSelectionRange([start, end]);
    setSelectionText(initials.content.toString().slice(start, end));
    setSelectionBackgroundColor('#9da6aa');//#b3f2cd
    // return;

    // // if(selection.start === selection.end) selection.end = selection.end + 1;
    
    // let boundary = 200;
    // let start = selection.start;
    // let end = selection.end;
    // // console.log(start);
    // // console.log(end);
    // // let contentRight = initials.content.toString().slice(end, initials.content.toString().length);
    // let contentLeft = initials.content.toString().slice((start - boundary) < 0?0:start - boundary, start);
    // let contentRight = initials.content.toString().slice(end, (end + boundary) > initials.content.toString().length?initials.content.toString().length:end + boundary);
    
    // let termRegExp = new RegExp("[\\b|\\s|\\n]+?", "gi");
    // let matches = contentLeft.matchAll(termRegExp);
    // let matchesObj = [];
    // position = 0;
    // for (const match of matches) {
    //   matchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++});
    // }
    // if(matchesObj.length > 0) start = matchesObj[matchesObj.length-1].end;
    // // console.log(matchesObj);

    // termRegExp = new RegExp("[\\b|\\s|\\n]+?", "gi");
    // matches = contentRight.matchAll(termRegExp);
    // matchesObj = [];
    // position = 0;
    // for (const match of matches) {
    //   matchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++});
    // }
    // if(matchesObj.length > 0) end = end + matchesObj[0].start;
    // // console.log(matchesObj);

    // if(selection.start === selection.end){
    //   // selection.start = start;
    //   // selection.end = end;
    // };

    // // console.log(start);
    // // console.log(end);

    // // let filter = styledSelectionsGlobal.filter( (styledSelection) => styledSelection.start<=end || styledSelection.end>=start );
    // // if(filter[0]) removeStyledSelection(filter[0].id)

    // for(let i = 0; i < styledSelectionsGlobal.length; i++){
    //   if(styledSelectionsGlobal[i].end > end && styledSelectionsGlobal[i].start < end) end = styledSelectionsGlobal[i].start;
    //   if(styledSelectionsGlobal[i].start < start && styledSelectionsGlobal[i].end > start) start = styledSelectionsGlobal[i].end;
    // }
    // setSelectionRangeLeft([0, start]);
    // setSelectionRangeRight([end, initials.content.toString().length]);

    // setSelectionRange([start, end]);
    // setSelectionText(initials.content.toString().slice(start, end));
    // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
    // // console.log(start);
    // // console.log(end);
    // // console.log(initials.content.toString().slice(start, end))
  };

  const handleTouchIndex = (e, touch) => {
    let offset = parseInt(item.chapters.split(',')[options.chapter]);
    // ### start of reduced by tags
    if(initials.isStyledTags){        
      let diff = 3 + contentBetweenTagsCP.length;// chapter tag difference
      for(let i=0;i<tagP.length;i++){// paragraph tag difference
        if(tagP[i].start < touch.start - offset) diff = diff + 3;
      }
      touch.start = touch.start - diff;
      touch.end = touch.end - diff;
    }
    // ### end of reduced by tags

    // open the Selected Page for formatting method
    // console.log('current scroll position: ' + scrollToIndex);

    // initials.measured = true; setMeasured(initials.measured);
    // sObj.displayContentChange = sObj.displayContentChange + 1;
    // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleTouchIndex'});
    
    if(options.view.toLowerCase() === 'matches'){// to make formatting not to take place on Matches
      // if(initials.selectionCounter < 1){
      //   initials.selectionCounter = 1;
      // }else{
      //   initials.selectionCounter = initials.selectionCounter + 1;
      // }
      
      // selection = {};
      // selected = [];
      options.previousView = 'Matches';//Styled
      options.view = 'Styled';
      setCurrentView('Styled');
      
      // alert('handleTouchIndex initials.selectionCounter: ' + initials.selectionCounter);
      // setSelectionCounter(initials.selectionCounter);
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleTouchIndex'});
      handleSelectionChange2Other(e, details, touch, index);
    }else{

      let ranges;
      // ranges = rangesMatched2;
      if(initials.useScrollView){ranges = initials.scrollViewData;}else{ranges = initials.flatListData;};

      if(touch.comment){
        alert('Your comment: ' + touch.comment);
      }else{
        let offset = parseInt(item.chapters.split(',')[options.chapter]);
        if(options.view.toLowerCase() === 'selected'){
          options.position = ranges.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
        }else{
          if(options.view.toLowerCase() === 'matches'){
            options.position = ranges.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
          }else{
            if(options.view.toLowerCase() === 'styled'){
              options.position = ranges.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
            }else{
              if(options.view.toLowerCase() === 'commented'){
                options.position = ranges.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
              }
            }
          }
        }
        if(options.position === -1) options.position = 0;
        // doScroll(1000, {reason: '', from: ''});
        
        // console.log(options.position);
        // console.log('offset: ' + offset);
        // console.log(touch);
        // console.log(rangesSelected2);
        // selection={};
        
        // options.previousView = options.view;
        // options.view='Styled';
        // setCurrentView('Styled');//Selected
        setFormatting(true); setFormatting1(true); setCurrentView(options.view);
        // handleSelectionChange2Other(e, item.details.toString(), {start: touch.start, end: touch.end, isGap: true, index: 0}, 0);

        // console.log(selectionStart);
        // setSelectionRangeLeft([0, selectionStart]);
        // setSelectionRangeRight([selectionEnd, initials.content.toString().length]);
        // setSelectionRange([selectionStart, selectionEnd]);
        // setSelectionText(initials.content.toString().slice(selectionStart, selectionEnd));
        // setSelectionBackgroundColor('#9da6aa');//#b3f2cd
        // console.log(selectionEnd);
        // if(options.previousView.toLowerCase() !== 'matches'){// to make formatting not to take place on Matches
          if(initials.selectionCounter < 1){
            initials.selectionCounter = 1;
          }else{
            initials.selectionCounter = initials.selectionCounter + 1;
          }
          
          // initials.selectionCounter = -1;//to be used to prevent onTextLayout
          // setSelectionCounter(initials.selectionCounter);
          // sObj.displayContentChange = sObj.displayContentChange + 1;
          selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleTouchIndex'});
        // }
        // doScroll(1000, {reason: '', from: ''});
      }
    }

    // touchIndex = {x: e.nativeEvent.layerX, y: e.nativeEvent.layerY};
    // console.log(linesPerPage);
    // console.log(charactersPerLine);
    // console.log(e.nativeEvent);
  }

  const findMatches = (rangeWords, flatLine, others) => {
    // let firstWordMatchIndex = [6, 12, 24];// first word in range to word in flatLine
    let firstWordMatchIndex = [];// first word in range to word in flatLine
    let wordMatchIndex = -1;
    let rangeWordsMerge = '';
    let lineWordsMerge = '';
    let ii = 0;// kth word match index search
    let jj = 0;
    let i = ii;
    let j = jj;
    // alert(flatLine.map(v=>v.toString()).join(', '));
    // alert(rangeWords.map(v=>v).join(', '));
    while(j < flatLine.length){
      while(i < rangeWords.length){
        if(rangeWords[i]) rangeWordsMerge = rangeWordsMerge + rangeWords[i].toString().trim();
        if(flatLine[j]) lineWordsMerge = lineWordsMerge + flatLine[j].toString().trim();
        // console.log('inner while...');
        // if(j < 60) alert('rangeWordsMerge: ' + rangeWordsMerge + ' lineWordsMerge: ' + lineWordsMerge);
        // console.log(lineWordsMerge);
        if(rangeWordsMerge.toString().toLowerCase() === lineWordsMerge.toString().toLowerCase()){
          wordMatchIndex = j;
          j = j + 1;
          i = i + 1;
        }else{
          wordMatchIndex = -1;
          i = rangeWords.length;// exit inner while
          // jj = jj + 1;
          // //repeat but j shifted by one
          // rangeWordsMerge = '';
          // lineWordsMerge = '';
          // i = 0;
          // j = jj;
        }
      }
      // alert('inner while loop finished or exited');
      if(wordMatchIndex !== -1){
        // save jj
        // alert('MATCH: rangeWordsMerge: ' + rangeWordsMerge + ' lineWordsMerge: ' + lineWordsMerge);
        firstWordMatchIndex.push(jj);
      }
      // start all over again but from jj
      wordMatchIndex = -1;
      jj = jj + 1;
      rangeWordsMerge = '';
      lineWordsMerge = '';
      i = 0;
      j = jj;
    }
    return firstWordMatchIndex;
  }

  // *********************************** scrolling function *****************
  // ************************************************************************
  const doScroll = (timeout, others) => {
    // timeout = 0;//1000
    if(page === 'Display2'){
      // if(isContentFlow){checkMeasurement({reason: 'doScroll'})}else{initials.measured = false};
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      position = options.position;
      // if(position === undefined || position === -1) {position = 0; options.position = 0;}
      // alert('inside doscroll');
      // alert('doScroll reason: ' + others.reason + ' selectText.reason: ' + initials.selectText.reason + ' position: ' + position + ' options.view: ' + options.view + ' ' + options.chapter + ' initials.dataCounter: ' + initials.dataCounter + ' initials.arr: ' + initials.arr.length + ' options.from: ' + options.from + ' initials.options.chapter: ' + initials.options.chapter);
      // console.log(scrollToIndexCordStyled);
      // console.log(refStyled);

      // if(initials.doScroll.reason.toLowerCase() === 'handledatacounter'){
      //   if(others.reason.toLowerCase() === 'ontextlayout'){
      //     // initials.doScroll.reason = others.reason;
      //     return;
      //   }
      // };
      initials.doScroll.reason = others.reason;

      setTimeout(()=>{
        // if (ref.current?.children[0]) alert(ref.current?.children[0]);
        // alert('1');
        // if (ref.current?.children[0].children[0]) alert(ref.current?.children[0].children[0]);
        // alert('2');
        // if (ref.current?.children[0].children[0].children[position]) alert(ref.current?.children[0].children[0].children[position]);
        // alert('3');
        // if (ref.current?.children[0].children[0].children[position].offsetTop) alert(ref.current?.children[0].children[0].children[position].offsetTop);
        // alert('4');
        // alert([...[...[...ref.current?.children][0].children][0].children][position].offsetTop);
        // alert('scrollToIndexCordSelected length: ' + scrollToIndexCordSelected.length);
        // alert('scrollToIndexCordMatches length: ' + scrollToIndexCordMatches.length);
        // alert('scrollToIndexCordStyled length: ' + scrollToIndexCordStyled.length + ' refStyled length: ' + refStyled.length + ', scrollToIndexCordCommented length: ' + scrollToIndexCordCommented.length + ', refCommented.length: ' + refCommented.length + ', scrollToIndexCordMatches length: ' + scrollToIndexCordMatches.length + ' refMatches length: ' + refMatches.length);
        // alert('scrollToIndexCordCommented length: ' + scrollToIndexCordCommented.length);
        if(obj && obj.length > 0){
          // let matchObj2;
          // if(sObj && sObj.position && sObj.position !== undefined){
          //   matchObj2 = obj[sObj.position];
          // }else{
          //   matchObj2 = obj[0];//use first if position has not been provided
          // }
          // position = 5;
          // matchObj2 = obj[position];
          // let charactersPerLine = Math.floor(scrollToIndexCord.windowWidth / scrollToIndexCord.width);
          // let linesPerContent = Math.floor(details.toString().length / charactersPerLine);
          // let scrollToIndex = Math.floor(matchObj2.start / charactersPerLine / linesPerContent * scrollToIndexCord.windowHeight);
          // let scrollToIndex = Math.floor(matchObj2.start / details.toString().length * scrollToIndexCord.windowHeight);
          // scrollToIndexCordMain.length>0?scrollToIndex = Math.floor(matchObj2.start / details.toString().length * scrollToIndexCordMain.height):scrollToIndex = 0;
          // console.log(position);
          // console.log(obj);
          // console.log(details.toString().length);
          // console.log(scrollToIndexCordMain);
          // setScrollToIndexCord({x: 0, y: matchObj2.start, width: 0, height: 0});
          // flatlistRef.current.scrollToIndex({ animated: true, index: index });
          // setTimeout(() => ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: true})(), 500);
          // if(!formatting1){
            // console.log('view: ' + options.view + ' useScrollView: ' + useScrollView);
            if(options.view.toLowerCase() === 'matches'){
              if(useScrollView){
                // console.log('checking');
                // console.log(scrollToIndexCordMatches);
                let actualPosition = scrollToIndexCordMatches.findLastIndex((item) => item.index === position);
                // alert('display matches position just before actualPosition: ' + position);
                // alert('display matches actualPosition: ' + actualPosition);
                // alert('ref: ' + ref.current);
                if(actualPosition === -1) actualPosition = 0;
                scrollToIndexCordMatches.length>0?scrollToIndex = scrollToIndexCordMatches[actualPosition].y:scrollToIndex = 0;
                // scrollToIndex = ref.current?.childNodes[0].childNodes[0].childNodes[position].offsetTop;
                
                // alert('scrollToIndex first: ' + scrollToIndex);
                // let actualPosition2 = refMatches.findLastIndex((item) => item.index === position);
                // // alert('display position just before actualPosition2: ' + position);
                // // alert('display actualPosition2: ' + actualPosition2);
                // if(actualPosition2 === -1) actualPosition2 = 0;
                // // refMatches.length>0?refMatches[actualPosition2].ref.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                // refMatches.length>0?refMatches[actualPosition2].ref.current.measureLayout(ref.current, (left, top, width, height)=>{ scrollToIndex = top }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                // // alert('scrollToIndex second: ' + scrollToIndex);

                // // reduce lines search space to use for arr. not working for some paragraphs such as paragraph 3 of chapter 1
                // console.log('doScroll initials.scrollViewData');
                // console.log(initials.scrollViewData);
                // let startFirst = initials.scrollViewData[0].start;
                // let endFirst = initials.scrollViewData[0].end;
                // let startLast = initials.scrollViewData[initials.scrollViewData.length -1].start;
                // let endLast = initials.scrollViewData[initials.scrollViewData.length -1].end;
                // let arr;
                // if(initials.isContentPartial && !initials.isContentPartialIncrement){
                //   arr = scrollToIndexCordStyled2.filter(v=>v.rangesAssociated2.findIndex(w=>(w.start >= startFirst && v.start <= endLast) || (w.end >= startFirst && v.end <= endLast)) !== -1);
                // }else{
                //   arr = scrollToIndexCordStyled2;
                // }
                
                let actualPosition3Before;
                let ranges2;
                // ranges2 = rangesMatched2;
                ranges2 = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;
                
                let arrFull = scrollToIndexCordMatches2;
                let arrPartial = scrollToIndexCordMatches2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                let arr2;
                let arrNew = [];
                if(initials.isContentPartial){
                  arr2 = arrPartial;
                }else{
                  arr2 = arrFull;
                }
                // let arr = arr2;
                let arr = initials.arr.length > 1?initials.arr:arr2.length > 1?arr2:arrFull;
                // alert(ranges2.map(v=>v.line + ' - ' + v.start + ' - ' + v.end + ' y: ' + v.y + ' view: ' + v.view + ' viewUsed: ' + v.viewUsed).join(', ') + ' $$$$$$$$$$ ' + arr.map(v=>v.index + ' - ' + v.start2 + ' - ' + v.end2 + ' y: ' + v.y).join(', ') + ' $$$$$$$$$$ arr.length: ' + arr.length + ' arrPartial: ' + arrPartial.length + ' ????? ' + arr.map(v=>v.words.join('')).join(', ') + ' $$$$$$$$$$ ' + ' item.id: ' + item.id + ' item.category: ' + item.category + ' options.chapter: ' + options.chapter + ' initials.dataCounter: ' + initials.dataCounter + ' initials.onTextLayoutCounter: ' + initials.onTextLayoutCounter);

                if(initials.isContentFlow){
                  let actualPosition3;
                  if(initials.useLineByLine){
                    actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                    // alert('display position just before actualPosition: ' + position);
                    // alert('display actualPosition: ' + actualPosition3);
                    if(actualPosition3 === -1) actualPosition3 = 0;
                    arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                  }else{
                    // method 1
                    // actualPosition3 = arr.findIndex((item, index) => item.start >= ranges2[position].start && item.start <= ranges2[position].end);
                    // actualPosition3 = arr.findLastIndex((item, index) => ranges2[position].start >= item.start);//really bad to use
                    // actualPosition3 = arr.findIndex((item, index) => ranges2[position].start >= item.start && ranges2[position].start <= item.end);
                    // alert('display position just before actualPosition: ' + position);
                    // alert('display actualPosition: ' + actualPosition3);
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                    // // method 2
                    // // pick one line more closer to the start of the range
                    // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                    // let line;
                    // if(linesAssociated.length > 0){
                    //   line = linesAssociated[0];
                    //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                    //     if(Math.abs(linesAssociated[i].start - ranges2[actualPosition3].start) < Math.abs(line.start - ranges2[actualPosition3].start)) line = linesAssociated[i];
                    //   }
                    //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                    //     if(Math.abs(linesAssociated[i].end - ranges2[actualPosition3].end) < Math.abs(line.end - ranges2[actualPosition3].end)) line = linesAssociated[i];
                    //   }

                    //   // let f = linesAssociated.filter(v=>ranges2[actualPosition3].start >= v.start && ranges2[actualPosition3].start <= v.end);
                    //   // if(f.length > 0) line = f[0];
                    // }
                    // line?scrollToIndex = line.y:scrollToIndex = 0;
                    
                    // if(line){
                    //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: ' + line.start + ' - ' + line.end);
                    // }else{
                    //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: null');
                    // }

                    // // method 3 (this method works for matches if content is chapter by chapter not paragraph by paragraph. ie. not initials.isContentPartial)
                    // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                    // actualPosition3Before = actualPosition3;
                    // // alert('display position just before actualPosition: ' + position + ' display actualPosition: ' + actualPosition3 + ' ranges2 length: ' + ranges2.length);
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                    // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                    // let rangeText = initials.content.toString().slice(ranges2[actualPosition3].start, ranges2[actualPosition3].end);
                    // rangeText = rangeText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
                    //   return '';
                    // });
                    // rangeText = rangeText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
                    //   return ' ';
                    // });
                    // rangeText = rangeText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
                    //   return '';
                    // });
                    // let rangeWords = rangeText.split(' ').filter(v=>v.toString().trim() !== '');
                    // let flatLine = [];//flatten the lines into one dimensional array
                    // for(let i = 0; i < arr.length; i++){
                    //   for(let j = 0; j < arr[i].words.length; j++){
                    //     flatLine.push(arr[i].words[j]);
                    //     // lineWordsMerge = lineWordsMerge + arr[i].words[j];
                    //   }
                    // }
                    // console.log(flatLine);
                    // console.log(rangeWords);
                    // console.log('searching for a match.............');
                    // let firstWordMatchIndex = findMatches(rangeWords, flatLine, {});
                    // // use the firstWordMatchIndex to determine the line to scroll to
                    // let lineIndex = -1;
                    // let linesFoundIndex = [];
                    // for(let j = 0; j < firstWordMatchIndex.length; j++){
                    //   let wordCount = 0;
                    //   let i = 0;
                    //   while(i < arr.length){
                    //     wordCount = wordCount + arr[i].words.length;
                    //     // console.log('i: ' + i + ' wordCount: ' + wordCount);
                    //     if(wordCount <= firstWordMatchIndex[j]){
                    //       i = i + 1;
                    //     }else{
                    //       // lineIndex = i - 1;
                    //       lineIndex = i;
                    //       i = arr.length;
                    //     }
                    //   }
                    //   linesFoundIndex.push(lineIndex);
                    // }

                    // lineIndex = -1;
                    // if(linesFoundIndex.length > 0){
                    //   lineIndex = linesFoundIndex[0];
                    //   for(let i = 1; i < linesFoundIndex.length; i++){// compare start
                    //     if(Math.abs(arr[linesFoundIndex[i]].start2 - ranges2[actualPosition3].start) < Math.abs(arr[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = linesFoundIndex[i];
                    //   }
                    //   for(let i = 1; i < linesFoundIndex.length; i++){// compare end
                    //     if(Math.abs(arr[linesFoundIndex[i]].end2 - ranges2[actualPosition3].end) < Math.abs(arr[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = linesFoundIndex[i];
                    //   }
                    // }
                    // // alert('doScroll for matches: linesFoundIndex.length: ' + linesFoundIndex.length);
                    // actualPosition3 = lineIndex;
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                    // // method 4
                    // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);// old method
                    // // actualPosition3 = ranges2.findLastIndex((item)=>(item.start<=options.start)); // new method not working well
                    // actualPosition3Before = actualPosition3;
                    // // alert('display position just before actualPosition: ' + position + ' display actualPosition: ' + actualPosition3 + ' ranges2 length: ' + ranges2.length);
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                    // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);// old method
                    // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>options.start >= a.start && options.end <= a.end) !== -1);// new method not working well
                    // let lineIndex = -1;
                    // if(linesAssociated && linesAssociated.length > 0){// overriding method
                    //   // actualPosition3 = linesAssociated[0].index;
                    //   // lineIndex = linesAssociated[0].index;
                    //   lineIndex = 0;
                    //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                    //     // if(Math.abs(linesAssociated[i].start2 - ranges2[actualPosition3].start) <= Math.abs(arr[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = linesAssociated[i].index;
                    //     if(Math.abs(linesAssociated[i].start2 - ranges2[actualPosition3].start) <= Math.abs(linesAssociated[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = i;
                    //   }
                    //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                    //     // if(Math.abs(linesAssociated[i].end2 - ranges2[actualPosition3].end) <= Math.abs(arr[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = linesAssociated[i].index;
                    //     if(Math.abs(linesAssociated[i].end2 - ranges2[actualPosition3].end) <= Math.abs(linesAssociated[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = i;
                    //   }
                    //   // alert('doScroll for matches: linesAssociated.length: ' + linesAssociated.length);
                    // }
                    // actualPosition3 = lineIndex;// actually + 1 should not be there but have been added for no reason to make it exact
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                    // arr.length>0 && linesAssociated.length>0?scrollToIndex = arr[linesAssociated[actualPosition3].index].y:scrollToIndex = 0;

                    // method 5
                    actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);// old method
                    actualPosition3Before = actualPosition3;
                    if(actualPosition3 === -1) actualPosition3 = 0;
                    (ranges2[actualPosition3].y)?scrollToIndex = ranges2[actualPosition3].y:scrollToIndex = 0;

                  }
                  if(scrollToIndex === undefined) scrollToIndex = 0;
                  // alert('scrollToIndex third: ' + scrollToIndex + ' arr: ' + arr.length + ' display position just before actualPosition: ' + position + ' display actualPosition: ' + actualPosition3Before + ' ranges2 length: ' + ranges2.length);
                }
                
                enableFormatting?(ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: true})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: true});
                // enableFormatting?refMatches2.current?.scrollTo({x: 0, y: scrollToIndex, animated: true}):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: true});
              }else{
                enableFormatting?(refFlatList.current?.scrollToIndex({index: scrollToIndex, animated: true})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: true});
              }
            }else{
              if(options.view.toLowerCase() === 'styled'){
                if(useScrollView){
                  let actualPosition = scrollToIndexCordStyled.findLastIndex((item) => item.index === position);
                  // alert('display styled position just before actualPosition: ' + position);
                  // alert('display styled actualPosition: ' + actualPosition);
                  if(actualPosition === -1) actualPosition = 0;
                  scrollToIndexCordStyled.length>0?scrollToIndex = scrollToIndexCordStyled[actualPosition].y:scrollToIndex = 0;
                  // scrollToIndex = ref.current?.childNodes[0].childNodes[0].childNodes[position].offsetTop;

                  // alert('scrollToIndex first: ' + scrollToIndex);
                  // let actualPosition2 = refStyled.findLastIndex((item) => item.index === position);
                  // // alert('display position just before actualPosition2: ' + position);
                  // // alert('display actualPosition2: ' + actualPosition2);
                  // if(actualPosition2 === -1) actualPosition2 = 0;
                  // // refStyled.length>0?refStyled[actualPosition2].ref.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                  // refStyled.length>0?refStyled[actualPosition2].ref.current.measureLayout(ref.current, (left, top, width, height)=>{ scrollToIndex = top }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                  // // alert('scrollToIndex second: ' + scrollToIndex);

                  let actualPosition3Before;
                  let ranges2;
                  ranges2 = rangesStyled2;
                  // ranges2 = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;

                  let arrFull = scrollToIndexCordStyled2;
                  let arrPartial = scrollToIndexCordStyled2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                  let arr2;
                  let arrNew = [];
                  if(initials.isContentPartial){
                    arr2 = arrPartial;
                  }else{
                    arr2 = arrFull;
                  }
                  // let arr = arr2;
                  // let arr = initials.arr.length > 1?initials.arr:arr2.length > 1?arr2:arrFull;
                  // let arr = arrFull;// for method 3

                  // reduce lines search space
                  let arr = [];
                  for(let i = arrFull.length -1; i >= 0; i--){
                    let f = arr.findIndex(v=>v.index === arrFull[i].index);
                    if(f === -1){arr.push(arrFull[i])};
                  }
                  arr = arr.sort(compareFnIndex);

                  if(initials.isContentFlow){
                    let actualPosition3;
                    if(initials.useLineByLine){
                      actualPosition3 = ranges2.findLastIndex((item, index) => index === position);
                      // alert('display position just before actualPosition: ' + position);
                      // alert('display actualPosition: ' + actualPosition3);
                      if(actualPosition3 === -1) actualPosition3 = 0;
                      arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                    }else{
                      // method 1
                      // actualPosition3 = arr.findIndex((item, index) => item.start >= ranges2[position].start && item.start <= ranges2[position].end);
                      // actualPosition3 = arr.findLastIndex((item, index) => ranges2[position].start >= item.start);//really bad to use
                      // actualPosition3 = arr.findIndex((item, index) => ranges2[position].start >= item.start && ranges2[position].start <= item.end);
                      // alert('display position just before actualPosition: ' + position);
                      // alert('display actualPosition: ' + actualPosition3);
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                      // // method 2
                      // // pick one line more closer to the start of the range
                      // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                      // let line;
                      // if(linesAssociated.length > 0){
                      //   line = linesAssociated[0];
                      //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                      //     if(Math.abs(linesAssociated[i].start - ranges2[actualPosition3].start) < Math.abs(line.start - ranges2[actualPosition3].start)) line = linesAssociated[i];
                      //   }
                      //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                      //     if(Math.abs(linesAssociated[i].end - ranges2[actualPosition3].end) < Math.abs(line.end - ranges2[actualPosition3].end)) line = linesAssociated[i];
                      //   }

                      //   // let f = linesAssociated.filter(v=>ranges2[actualPosition3].start >= v.start && ranges2[actualPosition3].start <= v.end);
                      //   // if(f.length > 0) line = f[0];
                      // }
                      // line?scrollToIndex = line.y:scrollToIndex = 0;
                      
                      // if(line){
                      //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: ' + line.start + ' - ' + line.end);
                      // }else{
                      //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: null');
                      // }

                      // method 3
                      actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                      actualPosition3Before = actualPosition3;
                      if(actualPosition3 === -1) actualPosition3 = 0;
                      // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                      // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                      let rangeText = initials.content.toString().slice(ranges2[actualPosition3].start, ranges2[actualPosition3].end);
                      rangeText = rangeText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
                        return '';
                      });
                      rangeText = rangeText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
                        return ' ';
                      });
                      rangeText = rangeText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
                        return '';
                      });
                      let rangeWords = rangeText.split(' ').filter(v=>v.toString().trim() !== '');
                      let flatLine = [];//flatten the lines into one dimensional array
                      for(let i = 0; i < arr.length; i++){
                        for(let j = 0; j < arr[i].words.length; j++){
                          flatLine.push(arr[i].words[j]);
                          // lineWordsMerge = lineWordsMerge + arr[i].words[j];
                        }
                      }
                      console.log(flatLine);
                      console.log(rangeWords);
                      console.log('searching for a match.............');
                      let firstWordMatchIndex = findMatches(rangeWords, flatLine, {});
                      // alert('outer while loop finished or exited');
                      // alert(firstWordMatchIndex.map(v=>v).join(', '));
                      // console.log('continue...............');
                      // use the firstWordMatchIndex to determine the line to scroll to
                      let lineIndex = -1;
                      let linesFoundIndex = [];
                      for(let j = 0; j < firstWordMatchIndex.length; j++){
                        let wordCount = 0;
                        let i = 0;
                        while(i < arr.length){
                          wordCount = wordCount + arr[i].words.length;
                          // console.log('i: ' + i + ' wordCount: ' + wordCount);
                          if(wordCount <= firstWordMatchIndex[j]){
                            i = i + 1;
                          }else{
                            // lineIndex = i - 1;
                            lineIndex = i;
                            i = arr.length;
                          }
                        }
                        linesFoundIndex.push(lineIndex);
                      }
                      // alert('linesFoundIndex');
                      // alert(linesFoundIndex.map(v=>v).join(', '));
                      // console.log('lines found --------------------');
                      lineIndex = -1;
                      if(linesFoundIndex.length > 0){
                        lineIndex = linesFoundIndex[0];
                        for(let i = 1; i < linesFoundIndex.length; i++){// compare start
                          if(Math.abs(arr[linesFoundIndex[i]].start2 - ranges2[actualPosition3].start) < Math.abs(arr[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = linesFoundIndex[i];
                        }
                        for(let i = 1; i < linesFoundIndex.length; i++){// compare end
                          if(Math.abs(arr[linesFoundIndex[i]].end2 - ranges2[actualPosition3].end) < Math.abs(arr[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = linesFoundIndex[i];
                        }
                      }
                      // alert('doScroll for styled: linesFoundIndex.length: ' + linesFoundIndex.length);
                      actualPosition3 = lineIndex;
                      if(actualPosition3 === -1) actualPosition3 = 0;
                      arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                      // // method 4
                      // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                      // actualPosition3Before = actualPosition3;
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                      // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                      // let lineIndex = -1;
                      // if(linesAssociated && linesAssociated.length > 0){// overriding method
                      //   // actualPosition3 = linesAssociated[0].index;
                      //   lineIndex = linesAssociated[0].index;
                      //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                      //     if(Math.abs(linesAssociated[i].start2 - rangesMatched2[actualPosition3].start) <= Math.abs(arr[lineIndex].start2 - rangesMatched2[actualPosition3].start)) lineIndex = linesAssociated[i].index;
                      //     // if(Math.abs(linesAssociated[i].start2 - ranges2[actualPosition3].start) <= Math.abs(linesAssociated[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = i;
                      //   }
                      //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                      //     if(Math.abs(linesAssociated[i].end2 - rangesMatched2[actualPosition3].end) <= Math.abs(arr[lineIndex].end2 - rangesMatched2[actualPosition3].end)) lineIndex = linesAssociated[i].index;
                      //     // if(Math.abs(linesAssociated[i].end2 - ranges2[actualPosition3].end) <= Math.abs(linesAssociated[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = i;
                      //   }
                      // }
                      // actualPosition3 = lineIndex;// actually + 1 should not be there but have been added for no reason to make it exact
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                      // // arr.length>0 && linesAssociated.length>0?scrollToIndex = arr[linesAssociated[actualPosition3].index].y:scrollToIndex = 0;

                      // // method 5
                      // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);// old method
                      // actualPosition3Before = actualPosition3;
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // (ranges2[actualPosition3].y)?scrollToIndex = ranges2[actualPosition3].y:scrollToIndex = 0;

                    }
                    if(scrollToIndex === undefined) scrollToIndex = 0;
                    // alert('scrollToIndex third: ' + scrollToIndex);
                  }

                  if(initials.isContentFlow && !arr.length>0){//should run only when onTextLayout does not run mostly on web
                  // if(initials.measured || initials.measuredChar){
                  let actualPositionFirst = scrollToIndexCordStyled3.findLastIndex((item) => item.index === 0);
                  let actualPositionLast = scrollToIndexCordStyled3.findLastIndex((item) => item.index === ranges2.length-1);
                  let actualPosition4 = scrollToIndexCordStyled3.findLastIndex((item) => item.index === position);
                  // alert('display position just before actualPosition: ' + position);
                  // alert('display actualPosition: ' + actualPosition4);
                  if(actualPosition4 === -1) actualPosition4 = 0;
                  let scrollToIndexPrev = scrollToIndex;//the view onLayout values
                  // scrollToIndexCordStyled3.length>0?scrollToIndex = Math.floor(widthCum({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast}) / scrollToIndexCordStyled[scrollToIndexCordStyled.length-1].width) * AllCharsLayout[0].height:scrollToIndex = 0;
                  scrollToIndexCordStyled3.length>0?scrollToIndex = Math.floor((lineCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast})) * AllCharsLayout[0].height):scrollToIndex = 0;
                  //method 1
                  // if(scrollToIndex !== 0){
                  //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                  //   scrollToIndex = scrollToIndex - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                  // }
                  //method 2
                  // if(scrollToIndexPrev !== 0){
                  //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                  //   scrollToIndex = scrollToIndexPrev - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                  // }
                  // alert('scrollToIndex fourth: ' + scrollToIndex);
                  // }
                  }

                  enableFormatting?(ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                  // enableFormatting?refStyled2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false}):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                }else{
                  enableFormatting?(refFlatList.current?.scrollToIndex({index: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                }
                // console.log('scroll to styled' + scrollToIndex);
              }else{
                if(options.view.toLowerCase() === 'commented'){
                  if(useScrollView){
                    let actualPosition = scrollToIndexCordCommented.findLastIndex((item) => item.index === position);
                    // alert('display commented position just before actualPosition: ' + position);
                    // alert('display commented actualPosition: ' + actualPosition);
                    if(actualPosition === -1) actualPosition = 0;
                    scrollToIndexCordCommented.length>0?scrollToIndex = scrollToIndexCordCommented[actualPosition].y:scrollToIndex = 0;
                    // scrollToIndex = ref.current?.childNodes[0].childNodes[0].childNodes[position].offsetTop;

                    // alert('scrollToIndex first: ' + scrollToIndex);
                    // let actualPosition2 = refCommented.findLastIndex((item) => item.index === position);
                    // // alert('display position just before actualPosition2: ' + position);
                    // // alert('display actualPosition2: ' + actualPosition2);
                    // if(actualPosition2 === -1) actualPosition2 = 0;
                    // // refCommented.length>0?refCommented[actualPosition2].ref.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                    // refCommented.length>0?refCommented[actualPosition2].ref.current.measureLayout(ref.current, (left, top, width, height)=>{ scrollToIndex = top }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                    // // alert('scrollToIndex second: ' + scrollToIndex);

                    let actualPosition3Before;
                    let ranges2;
                    // ranges2 = rangesCommented2;
                    ranges2 = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;

                    let arrFull = scrollToIndexCordCommented2;
                    let arrPartial = scrollToIndexCordCommented2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                    let arr2;
                    let arrNew = [];
                    if(initials.isContentPartial){
                      arr2 = arrPartial;
                    }else{
                      arr2 = arrFull;
                    }
                    // let arr = arr2;
                    let arr = initials.arr.length > 1?initials.arr:arr2.length > 1?arr2:arrFull;
                    // let arr = arrFull;

                    // arr = [
                    //   {start: 0, end: 25, y: 10, words: ['<c1>'], rangesAssociated: [{start: 0, end: 4}], rangesAssociated2: [{start: 0, end: 4}]},
                    //   {start: 25, end: 50, y: 32, words: ['<p1>', '"This', 'is', 'a', 'house', 'of'], rangesAssociated: [{start: 4, end: 6}, {start: 6, end: 10}, {start: 10, end: 61}, {start: 61, end: 63}], rangesAssociated2: [{start: 4, end: 6}, {start: 6, end: 10}, {start: 10, end: 61}, {start: 61, end: 63}]},
                    //   {start: 50, end: 75, y: 64, words: ['Hell..and', 'i', 'looked', 'over', 'there'], rangesAssociated: [{start: 63, end: 90}, {start: 90, end: 92}, {start: 92, end: 104}], rangesAssociated2: [{start: 63, end: 90}, {start: 90, end: 92}, {start: 92, end: 104}]},
                    //   {start: 75, end: 100, y: 96, words: ['and', 'like', 'a', 'great', 'big', 'cellar', 'or'], rangesAssociated: [{start: 92, end: 104}, {start: 104, end: 106}, {start: 106, end: 135}], rangesAssociated2: [{start: 92, end: 104}, {start: 104, end: 106}, {start: 106, end: 135}]},
                    //   {start: 100, end: 125, y: 128, words: ['big', 'walls', 'down', 'beneath', 'a'], rangesAssociated: [{start: 106, end: 135}, {start: 135, end: 137}, {start: 137, end: 156}], rangesAssociated2: [{start: 106, end: 135}, {start: 135, end: 137}, {start: 137, end: 156}]},
                    //   {start: 125, end: 150, y: 160, words: ['great', 'big', 'cave', 'and', 'great'], rangesAssociated: [{start: 137, end: 156}], rangesAssociated2: [{start: 137, end: 156}]},
                    //   {start: 150, end: 175, y: 192, words: ['i', 'am', 'going', 'to', 'school', 'to', 'celebrate', 'the', 'fact', 'that'], rangesAssociated: [{start: 156, end: 176}], rangesAssociated2: [{start: 156, end: 176}]},
                    //   {start: 175, end: 200, y: 224, words: ['i', 'won', 'the', 'lottery', 'yesterday'], rangesAssociated: [{start: 176, end: 180}], rangesAssociated2: [{start: 176, end: 180}]},
                    //   {start: 225, end: 250, y: 256, words: ['in', 'the', 'morning'], rangesAssociated: [{start: 180, end: 188}], rangesAssociated2: [{start: 180, end: 188}]},
                    // ];
                    if(initials.isContentFlow){
                      let actualPosition3;
                      if(initials.useLineByLine){
                        actualPosition3 = ranges2.findLastIndex((item, index) => index === position);
                        // alert('display position just before actualPosition: ' + position);
                        // alert('display actualPosition: ' + actualPosition3);
                        if(actualPosition3 === -1) actualPosition3 = 0;
                        arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                      }else{
                        // method 1
                        // actualPosition3 = arr.findIndex((item, index) => item.start >= ranges2[position].start && item.start <= ranges2[position].end);
                        // actualPosition3 = arr.findLastIndex((item, index) => ranges2[position].start >= item.start);//really bad to use
                        // actualPosition3 = arr.findIndex((item, index) => ranges2[position].start >= item.start && ranges2[position].start <= item.end);
                        // actualPosition3 = arr.findIndex((item, index) => (ranges2[position].start >= item.start && ranges2[position].start <= item.end) || (item.start >= ranges2[position].start && item.start <= ranges2[position].end));//combined with the first method
                        // alert('display position just before actualPosition: ' + position);
                        // alert('display actualPosition: ' + actualPosition3);
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                        
                        // // method 2
                        // // pick one line more closer to the start of the range
                        // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                        // let line;
                        // if(linesAssociated.length > 0){
                        //   line = linesAssociated[0];
                        //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                        //     if(Math.abs(linesAssociated[i].start - ranges2[actualPosition3].start) < Math.abs(line.start - ranges2[actualPosition3].start)) line = linesAssociated[i];
                        //   }
                        //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                        //     if(Math.abs(linesAssociated[i].end - ranges2[actualPosition3].end) < Math.abs(line.end - ranges2[actualPosition3].end)) line = linesAssociated[i];
                        //   }

                        //   // let f = linesAssociated.filter(v=>ranges2[actualPosition3].start >= v.start && ranges2[actualPosition3].start <= v.end);
                        //   // if(f.length > 0) line = f[0];
                        // }
                        // line?scrollToIndex = line.y:scrollToIndex = 0;
                        
                        // if(line){
                        //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: ' + line.start + ' - ' + line.end);
                        // }else{
                        //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: null');
                        // }

                        // // method 3
                        // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                        // actualPosition3Before = actualPosition3;
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                        // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                        // let rangeText = initials.content.toString().slice(ranges2[actualPosition3].start, ranges2[actualPosition3].end);
                        // rangeText = rangeText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
                        //   return '';
                        // });
                        // rangeText = rangeText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
                        //   return ' ';
                        // });
                        // rangeText = rangeText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
                        //   return '';
                        // });
                        // let rangeWords = rangeText.split(' ').filter(v=>v.toString().trim() !== '');
                        // let flatLine = [];//flatten the lines into one dimensional array
                        // for(let i = 0; i < arr.length; i++){
                        //   for(let j = 0; j < arr[i].words.length; j++){
                        //     flatLine.push(arr[i].words[j]);
                        //     // lineWordsMerge = lineWordsMerge + arr[i].words[j];
                        //   }
                        // }
                        // console.log(flatLine);
                        // console.log(rangeWords);
                        // console.log('searching for a match.............');
                        // let firstWordMatchIndex = findMatches(rangeWords, flatLine, {});
                        // // alert('outer while loop finished or exited');
                        // // alert(firstWordMatchIndex.map(v=>v).join(', '));
                        // // console.log('continue...............');
                        // // use the firstWordMatchIndex to determine the line to scroll to
                        // let lineIndex = -1;
                        // let linesFoundIndex = [];
                        // for(let j = 0; j < firstWordMatchIndex.length; j++){
                        //   let wordCount = 0;
                        //   let i = 0;
                        //   while(i < arr.length){
                        //     wordCount = wordCount + arr[i].words.length;
                        //     // console.log('i: ' + i + ' wordCount: ' + wordCount);
                        //     if(wordCount <= firstWordMatchIndex[j]){
                        //       i = i + 1;
                        //     }else{
                        //       // lineIndex = i - 1;
                        //       lineIndex = i;
                        //       i = arr.length;
                        //     }
                        //   }
                        //   linesFoundIndex.push(lineIndex);
                        // }
                        // // alert('linesFoundIndex');
                        // // alert(linesFoundIndex.map(v=>v).join(', '));
                        // // console.log('lines found --------------------');
                        // lineIndex = -1;
                        // if(linesFoundIndex.length > 0){
                        //   lineIndex = linesFoundIndex[0];
                        //   for(let i = 1; i < linesFoundIndex.length; i++){// compare start
                        //     if(Math.abs(arr[linesFoundIndex[i]].start2 - ranges2[actualPosition3].start) < Math.abs(arr[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = linesFoundIndex[i];
                        //   }
                        //   for(let i = 1; i < linesFoundIndex.length; i++){// compare end
                        //     if(Math.abs(arr[linesFoundIndex[i]].end2 - ranges2[actualPosition3].end) < Math.abs(arr[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = linesFoundIndex[i];
                        //   }
                        // }
                        // // alert('doScroll for commented: linesFoundIndex.length: ' + linesFoundIndex.length);
                        // actualPosition3 = lineIndex;
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                        
                        // // method 4
                        // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                        // actualPosition3Before = actualPosition3;
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                        // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                        // let lineIndex = -1;
                        // if(linesAssociated && linesAssociated.length > 0){// overriding method
                        //   // actualPosition3 = linesAssociated[0].index;
                        //   lineIndex = linesAssociated[0].index;
                        //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                        //     if(Math.abs(linesAssociated[i].start2 - rangesMatched2[actualPosition3].start) <= Math.abs(arr[lineIndex].start2 - rangesMatched2[actualPosition3].start)) lineIndex = linesAssociated[i].index;
                        //     // if(Math.abs(linesAssociated[i].start2 - ranges2[actualPosition3].start) <= Math.abs(linesAssociated[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = i;
                        //   }
                        //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                        //     if(Math.abs(linesAssociated[i].end2 - rangesMatched2[actualPosition3].end) <= Math.abs(arr[lineIndex].end2 - rangesMatched2[actualPosition3].end)) lineIndex = linesAssociated[i].index;
                        //     // if(Math.abs(linesAssociated[i].end2 - ranges2[actualPosition3].end) <= Math.abs(linesAssociated[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = i;
                        //   }
                        // }
                        // actualPosition3 = lineIndex;// actually + 1 should not be there but have been added for no reason to make it exact
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                        // // arr.length>0 && linesAssociated.length>0?scrollToIndex = arr[linesAssociated[actualPosition3].index].y:scrollToIndex = 0;

                        // method 5
                        actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);// old method
                        actualPosition3Before = actualPosition3;
                        if(actualPosition3 === -1) actualPosition3 = 0;
                        (ranges2[actualPosition3].y)?scrollToIndex = ranges2[actualPosition3].y:scrollToIndex = 0;
                        
                      }

                      if(scrollToIndex === undefined) scrollToIndex = 0;
                      // alert('scrollToIndex third: ' + scrollToIndex);
                    }

                    if(initials.isContentFlow && !arr.length>0){//should run only when onTextLayout does not run mostly on web
                    // if(initials.measured || initials.measuredChar){
                      let actualPositionFirst = scrollToIndexCordCommented3.findLastIndex((item) => item.index === 0);
                      let actualPositionLast = scrollToIndexCordCommented3.findLastIndex((item) => item.index === ranges2.length-1);
                      let actualPosition4 = scrollToIndexCordCommented3.findLastIndex((item) => item.index === position);
                      // alert('display position just before actualPosition: ' + position);
                      // alert('display actualPosition: ' + actualPosition4);
                      if(actualPosition4 === -1) actualPosition4 = 0;
                      let scrollToIndexPrev = scrollToIndex;//the view onLayout values
                      // scrollToIndexCordCommented3.length>0?scrollToIndex = Math.floor(widthCum({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast}) / scrollToIndexCordCommented[scrollToIndexCordCommented.length-1].width) * AllCharsLayout[0].height:scrollToIndex = 0;
                      scrollToIndexCordCommented3.length>0?scrollToIndex = Math.floor((lineCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast})) * AllCharsLayout[0].height):scrollToIndex = 0;
                      //method 1
                      // if(scrollToIndex !== 0){
                      //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                      //   scrollToIndex = scrollToIndex - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                      // }
                      //method 2
                      // if(scrollToIndexPrev !== 0){
                      //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                      //   scrollToIndex = scrollToIndexPrev - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                      // }
                      // alert('scrollToIndex fourth: ' + scrollToIndex);
                    // }
                    }
                    
                    enableFormatting?(ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                    // enableFormatting?refCommented2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false}):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                  }else{
                    enableFormatting?(refFlatList.current?.scrollToIndex({index: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                  }
                  // console.log('scroll to commented' + scrollToIndex);
                }else{
                  // console.log('scroll to index not defined. check.');
                  if(options.view.toLowerCase() === 'selected'){
                    if(useScrollView){
                      let actualPosition = scrollToIndexCordSelected.findLastIndex((item) => item.index === position);
                      // alert('display selected position just before actualPosition: ' + position);
                      // alert('display selected actualPosition: ' + actualPosition);
                      if(actualPosition === -1) actualPosition = 0;
                      scrollToIndexCordSelected.length>0?scrollToIndex = scrollToIndexCordSelected[actualPosition].y:scrollToIndex = 0;
                      
                      // // alert('scrollToIndex first: ' + scrollToIndex);
                      // let actualPosition2 = refSelected.findLastIndex((item) => item.index === position);
                      // // alert('display position just before actualPosition2: ' + position);
                      // // alert('display actualPosition2: ' + actualPosition2);
                      // if(actualPosition2 === -1) actualPosition2 = 0;
                      // // refSelected.length>0?refSelected[actualPosition2].ref.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                      // refSelected.length>0?refSelected[actualPosition2].ref.current.measureLayout(ref.current, (left, top, width, height)=>{ scrollToIndex = top }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                      // // alert('scrollToIndex second: ' + scrollToIndex);

                      let actualPosition3Before;
                      let ranges2;
                      ranges2 = rangesSelected2;
                      // ranges2 = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;

                      let arrFull = scrollToIndexCordSelected2;
                      let arrPartial = scrollToIndexCordSelected2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                      let arr2;
                      let arrNew = [];
                      if(initials.isContentPartial){
                        arr2 = arrPartial;
                      }else{
                        arr2 = arrFull;
                      }
                      // let arr = arr2;
                      // let arr = initials.arr.length > 1?initials.arr:arr2.length > 1?arr2:arrFull;
                      // let arr = arrFull;

                      // reduce lines search space
                      let arr = [];
                      for(let i = arrFull.length -1; i >= 0; i--){
                        let f = arr.findIndex(v=>v.index === arrFull[i].index);
                        if(f === -1){arr.push(arrFull[i])};
                      }
                      arr = arr.sort(compareFnIndex);

                      if(initials.isContentFlow){
                        let actualPosition3;
                        if(initials.useLineByLine){
                          actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                          // alert('display position just before actualPosition: ' + position);
                          // alert('display actualPosition: ' + actualPosition3);
                          if(actualPosition3 === -1) actualPosition3 = 0;
                          arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                        }else{
                          // // method 1
                          // // actualPosition3 = arr.findIndex((item, index) => item.start >= ranges2[position].start && item.start <= ranges2[position].end);
                          // // actualPosition3 = arr.findLastIndex((item, index) => ranges2[position].start >= item.start);
                          // actualPosition3 = arr.findIndex((item, index) => ranges2[position].start >= item.start && ranges2[position].start <= item.end);
                          // // alert('display position just before actualPosition: ' + position);
                          // // alert('display actualPosition: ' + actualPosition3);
                          // if(actualPosition3 === -1) actualPosition3 = 0;
                          // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                          // // method 2
                          // // pick one line more closer to the start of the range
                          // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                          // if(actualPosition3 === -1) actualPosition3 = 0;
                          // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                          // let line;
                          // if(linesAssociated.length > 0){
                          //   line = linesAssociated[0];
                          //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                          //     if(Math.abs(linesAssociated[i].start - ranges2[actualPosition3].start) < Math.abs(line.start - ranges2[actualPosition3].start)) line = linesAssociated[i];
                          //   }
                          //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                          //     if(Math.abs(linesAssociated[i].end - ranges2[actualPosition3].end) < Math.abs(line.end - ranges2[actualPosition3].end)) line = linesAssociated[i];
                          //   }

                          //   // let f = linesAssociated.filter(v=>ranges2[actualPosition3].start >= v.start && ranges2[actualPosition3].start <= v.end);
                          //   // if(f.length > 0) line = f[0];
                          // }
                          // line?scrollToIndex = line.y:scrollToIndex = 0;
                          
                          // if(line){
                          //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: ' + line.start + ' - ' + line.end);
                          // }else{
                          //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: null');
                          // }

                          // method 3
                          actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                          actualPosition3Before = actualPosition3;
                          if(actualPosition3 === -1) actualPosition3 = 0;
                          // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                          // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                          let rangeText = initials.content.toString().slice(ranges2[actualPosition3].start, ranges2[actualPosition3].end);
                          rangeText = rangeText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
                            return '';
                          });
                          rangeText = rangeText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
                            return ' ';
                          });
                          rangeText = rangeText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
                            return '';
                          });
                          let rangeWords = rangeText.split(' ').filter(v=>v.toString().trim() !== '');
                          let flatLine = [];//flatten the lines into one dimensional array
                          for(let i = 0; i < arr.length; i++){
                            for(let j = 0; j < arr[i].words.length; j++){
                              flatLine.push(arr[i].words[j]);
                              // lineWordsMerge = lineWordsMerge + arr[i].words[j];
                            }
                          }
                          console.log(flatLine);
                          console.log(rangeWords);
                          console.log('searching for a match.............');
                          let firstWordMatchIndex = findMatches(rangeWords, flatLine, {});
                          // alert('outer while loop finished or exited');
                          // alert(firstWordMatchIndex.map(v=>v).join(', '));
                          // console.log('continue...............');
                          // use the firstWordMatchIndex to determine the line to scroll to
                          let lineIndex = -1;
                          let linesFoundIndex = [];
                          for(let j = 0; j < firstWordMatchIndex.length; j++){
                            let wordCount = 0;
                            let i = 0;
                            while(i < arr.length){
                              wordCount = wordCount + arr[i].words.length;
                              // console.log('i: ' + i + ' wordCount: ' + wordCount);
                              if(wordCount <= firstWordMatchIndex[j]){
                                i = i + 1;
                              }else{
                                // lineIndex = i - 1;
                                lineIndex = i;
                                i = arr.length;
                              }
                            }
                            linesFoundIndex.push(lineIndex);
                          }
                          // alert('linesFoundIndex');
                          // alert(linesFoundIndex.map(v=>v).join(', '));
                          // console.log('lines found --------------------');
                          lineIndex = -1;
                          if(linesFoundIndex.length > 0){
                            lineIndex = linesFoundIndex[0];
                            for(let i = 1; i < linesFoundIndex.length; i++){// compare start
                              if(Math.abs(arr[linesFoundIndex[i]].start2 - ranges2[actualPosition3].start) < Math.abs(arr[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = linesFoundIndex[i];
                            }
                            for(let i = 1; i < linesFoundIndex.length; i++){// compare end
                              if(Math.abs(arr[linesFoundIndex[i]].end2 - ranges2[actualPosition3].end) < Math.abs(arr[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = linesFoundIndex[i];
                            }
                          }
                          // alert('doScroll for selected: linesFoundIndex.length: ' + linesFoundIndex.length);
                          actualPosition3 = lineIndex;
                          if(actualPosition3 === -1) actualPosition3 = 0;
                          arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                          // // method 4
                          // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                          // actualPosition3Before = actualPosition3;
                          // if(actualPosition3 === -1) actualPosition3 = 0;
                          // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                          // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                          // let lineIndex = -1;
                          // if(linesAssociated && linesAssociated.length > 0){// overriding method
                          //   // actualPosition3 = linesAssociated[0].index;
                          //   lineIndex = linesAssociated[0].index;
                          //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                          //     if(Math.abs(linesAssociated[i].start2 - rangesMatched2[actualPosition3].start) <= Math.abs(arr[lineIndex].start2 - rangesMatched2[actualPosition3].start)) lineIndex = linesAssociated[i].index;
                          //     // if(Math.abs(linesAssociated[i].start2 - ranges2[actualPosition3].start) <= Math.abs(linesAssociated[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = i;
                          //   }
                          //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                          //     if(Math.abs(linesAssociated[i].end2 - rangesMatched2[actualPosition3].end) <= Math.abs(arr[lineIndex].end2 - rangesMatched2[actualPosition3].end)) lineIndex = linesAssociated[i].index;
                          //     // if(Math.abs(linesAssociated[i].end2 - ranges2[actualPosition3].end) <= Math.abs(linesAssociated[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = i;
                          //   }
                          // }
                          // actualPosition3 = lineIndex;// actually + 1 should not be there but have been added for no reason to make it exact
                          // if(actualPosition3 === -1) actualPosition3 = 0;
                          // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                          // // arr.length>0 && linesAssociated.length>0?scrollToIndex = arr[linesAssociated[actualPosition3].index].y:scrollToIndex = 0;

                          // // method 5
                          // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);// old method
                          // actualPosition3Before = actualPosition3;
                          // if(actualPosition3 === -1) actualPosition3 = 0;
                          // (ranges2[actualPosition3].y)?scrollToIndex = ranges2[actualPosition3].y:scrollToIndex = 0;
                        }
                        
                        if(scrollToIndex === undefined) scrollToIndex = 0;
                        // alert('scrollToIndex third: ' + scrollToIndex);
                      }

                      if(initials.isContentFlow && !arr.length>0){//should run only when onTextLayout does not run mostly on web
                      // if(initials.measured || initials.measuredChar){
                        let actualPositionFirst = scrollToIndexCordSelected3.findLastIndex((item) => item.index === 0);
                        let actualPositionLast = scrollToIndexCordSelected3.findLastIndex((item) => item.index === rangesSelected2.length-1);
                        let actualPosition4 = scrollToIndexCordSelected3.findLastIndex((item) => item.index === position);
                        // alert('display position just before actualPosition: ' + position);
                        // alert('display actualPosition: ' + actualPosition4);
                        if(actualPosition4 === -1) actualPosition4 = 0;
                        let scrollToIndexPrev = scrollToIndex;//the view onLayout values
                        // scrollToIndexCordSelected3.length>0?scrollToIndex = Math.floor(widthCum({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast}) / scrollToIndexCordSelected[scrollToIndexCordSelected.length-1].width) * AllCharsLayout[0].height:scrollToIndex = 0;
                        scrollToIndexCordSelected3.length>0?scrollToIndex = Math.floor((lineCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast})) * AllCharsLayout[0].height):scrollToIndex = 0;
                        //method 1
                        // if(scrollToIndex !== 0){
                        //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                        //   scrollToIndex = scrollToIndex - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                        // }
                        //method 2
                        // if(scrollToIndexPrev !== 0){
                        //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                        //   scrollToIndex = scrollToIndexPrev - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                        // }
                        // alert('scrollToIndex fourth: ' + scrollToIndex);
                      // }
                      }

                      enableFormatting?(ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                      // enableFormatting?(refSelected2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                    }else{
                      enableFormatting?(refFlatList.current?.scrollToIndex({index: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                    }
                  }
                }
              }
            }
          // }else{
            
          // }
          
        }else{
          // if(!formatting1 && !formatting2) enableFormatting?ref.current?.scrollTo({x: 0, y: 0, animated: false}):ref2.current?.scrollTo({x: 0, y: 0, animated: false})
          // if(!formatting1){
            if(options.view.toLowerCase() === 'styled'){
              if(useScrollView){
                let actualPosition = scrollToIndexCordStyled.findLastIndex((item) => item.index === position);
                // alert('display position just before actualPosition: ' + position);
                // alert('display actualPosition: ' + actualPosition);
                if(actualPosition === -1) actualPosition = 0;
                scrollToIndexCordStyled.length>0?scrollToIndex = scrollToIndexCordStyled[actualPosition].y:scrollToIndex = 0;
                // scrollToIndex = ref.current?.childNodes[0].childNodes[0].childNodes[position].offsetTop;
                
                // alert('scrollToIndex first: ' + scrollToIndex);
                // let actualPosition2 = refStyled.findLastIndex((item) => item.index === position);
                // // alert('display position just before actualPosition2: ' + position);
                // // alert('display actualPosition2: ' + actualPosition2);
                // if(actualPosition2 === -1) actualPosition2 = 0;
                // // refStyled.length>0?refStyled[actualPosition2].ref.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                // refStyled.length>0?refStyled[actualPosition2].ref.current.measureLayout(ref.current, (left, top, width, height)=>{ scrollToIndex = top }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                // alert('scrollToIndex second: ' + scrollToIndex);

                // setTimeout(refStyled[actualPosition2].e.measure( (fx, fy, width, height, px, py) => {
                //   alert('Y offset to frame: ' + fy)
                // }), 0)
                
                // let measured = measure(refStyled[actualPosition2].ref.current);
                // alert('measured 1');
                // alert(measured.y);
                // measured = measure(refStyled[actualPosition2].ref);
                // alert('measured 2');
                // alert(measured.y);
                // measured = measure(refStyled[actualPosition2].e);
                // alert('measured 3');
                // alert(measured.y);

                let actualPosition3Before;
                let ranges2;
                ranges2 = rangesStyled2;
                // ranges2 = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;

                let arrFull = scrollToIndexCordStyled2;
                let arrPartial = scrollToIndexCordStyled2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                let arr2;
                let arrNew = [];
                if(initials.isContentPartial){
                  arr2 = arrPartial;
                }else{
                  arr2 = arrFull;
                }
                // let arr = arr2;
                // let arr = initials.arr.length > 1?initials.arr:arr2.length > 1?arr2:arrFull;
                // let arr = arrFull;

                // reduce lines search space
                let arr = [];
                for(let i = arrFull.length -1; i >= 0; i--){
                  let f = arr.findIndex(v=>v.index === arrFull[i].index);
                  if(f === -1){arr.push(arrFull[i])};
                }
                arr = arr.sort(compareFnIndex);

                // // reduce lines search space to use for arr. not working for some paragraphs such as paragraph 3 of chapter 1
                // console.log('doScroll initials.scrollViewData');
                // console.log(initials.scrollViewData);
                // let startFirst = initials.scrollViewData[0].start;
                // let endFirst = initials.scrollViewData[0].end;
                // let startLast = initials.scrollViewData[initials.scrollViewData.length -1].start;
                // let endLast = initials.scrollViewData[initials.scrollViewData.length -1].end;
                // let arr;
                // if(initials.isContentPartial && !initials.isContentPartialIncrement){
                //   arr = scrollToIndexCordStyled2.filter(v=>v.rangesAssociated2.findIndex(w=>(w.start >= startFirst && v.start <= endLast) || (w.end >= startFirst && v.end <= endLast)) !== -1);
                // }else{
                //   arr = scrollToIndexCordStyled2;
                // }
                
                // alert(ranges2.map(v=>v.line + ' - ' + v.start + ' - ' + v.end + ' y: ' + v.y + ' view: ' + v.view + ' viewUsed: ' + v.viewUsed).join(', ') + ' $$$$$$$$$$ ' + arr.map(v=>v.index + ' - ' + v.start2 + ' - ' + v.end2 + ' y: ' + v.y).join(', ') + ' $$$$$$$$$$ arr.length: ' + arr.length + ' arrPartial: ' + arrPartial.length + ' ????? ' + arr.map(v=>v.words.join('')).join(', ') + ' $$$$$$$$$$ ' + ' item.id: ' + item.id + ' item.category: ' + item.category + ' options.chapter: ' + options.chapter + ' initials.dataCounter: ' + initials.dataCounter + ' initials.onTextLayoutCounter: ' + initials.onTextLayoutCounter);
                // alert('.........arr: ' + arr.length + ' arr unique: ' + unique(arr, {}).length);
                if(initials.isContentFlow){
                  let actualPosition3;
                  if(initials.useLineByLine){
                    actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                    // alert('display position just before actualPosition: ' + position);
                    // alert('display actualPosition: ' + actualPosition3);
                    if(actualPosition3 === -1) actualPosition3 = 0;
                    arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                  }else{
                    // method 1
                    // actualPosition3 = arr.findIndex((item, index) => item.start >= ranges2[position].start && item.start <= ranges2[position].end);
                    // actualPosition3 = arr.findLastIndex((item, index) => ranges2[position].start >= item.start);//really bad to use
                    // actualPosition3 = arr.findIndex((item, index) => ranges2[position].start >= item.start && ranges2[position].start <= item.end);
                    // alert('display position just before actualPosition: ' + position);
                    // alert('display actualPosition: ' + actualPosition3);
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                    // // method 2
                    // // pick one line more closer to the start of the range
                    // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                    // let line;
                    // if(linesAssociated.length > 0){
                    //   line = linesAssociated[0];
                    //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                    //     if(Math.abs(linesAssociated[i].start - ranges2[actualPosition3].start) < Math.abs(line.start - ranges2[actualPosition3].start)) line = linesAssociated[i];
                    //   }
                    //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                    //     if(Math.abs(linesAssociated[i].end - ranges2[actualPosition3].end) < Math.abs(line.end - ranges2[actualPosition3].end)) line = linesAssociated[i];
                    //   }

                    //   // let f = linesAssociated.filter(v=>ranges2[actualPosition3].start >= v.start && ranges2[actualPosition3].start <= v.end);
                    //   // if(f.length > 0) line = f[0];
                    // }
                    // line?scrollToIndex = line.y:scrollToIndex = 0;
                    
                    // if(line){
                    //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: ' + line.start + ' - ' + line.end);
                    // }else{
                    //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: null');
                    // }

                    // method 3
                    actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                    actualPosition3Before = actualPosition3;
                    if(actualPosition3 === -1) actualPosition3 = 0;
                    // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                    // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                    let rangeText = initials.content.toString().slice(ranges2[actualPosition3].start, ranges2[actualPosition3].end);
                    rangeText = rangeText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
                      return '';
                    });
                    rangeText = rangeText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
                      return ' ';
                    });
                    rangeText = rangeText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
                      return '';
                    });
                    let rangeWords = rangeText.split(' ').filter(v=>v.toString().trim() !== '');
                    let flatLine = [];//flatten the lines into one dimensional array
                    for(let i = 0; i < arr.length; i++){
                      for(let j = 0; j < arr[i].words.length; j++){
                        flatLine.push(arr[i].words[j]);
                        // lineWordsMerge = lineWordsMerge + arr[i].words[j];
                      }
                    }
                    console.log(flatLine);
                    console.log(rangeWords);
                    console.log('searching for a match.............');
                    let firstWordMatchIndex = findMatches(rangeWords, flatLine, {});
                    // alert('outer while loop finished or exited');
                    // alert(firstWordMatchIndex.map(v=>v).join(', '));
                    // console.log('continue...............');
                    // use the firstWordMatchIndex to determine the line to scroll to
                    let lineIndex = -1;
                    let linesFoundIndex = [];
                    for(let j = 0; j < firstWordMatchIndex.length; j++){
                      let wordCount = 0;
                      let i = 0;
                      while(i < arr.length){
                        wordCount = wordCount + arr[i].words.length;
                        // console.log('i: ' + i + ' wordCount: ' + wordCount);
                        if(wordCount <= firstWordMatchIndex[j]){
                          i = i + 1;
                        }else{
                          // lineIndex = i - 1;
                          lineIndex = i;
                          i = arr.length;
                        }
                      }
                      linesFoundIndex.push(lineIndex);
                    }
                    // alert('linesFoundIndex');
                    // alert(linesFoundIndex.map(v=>v).join(', '));
                    // console.log('lines found --------------------');
                    lineIndex = -1;
                    if(linesFoundIndex.length > 0){
                      lineIndex = linesFoundIndex[0];
                      for(let i = 1; i < linesFoundIndex.length; i++){// compare start
                        if(Math.abs(arr[linesFoundIndex[i]].start2 - ranges2[actualPosition3].start) < Math.abs(arr[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = linesFoundIndex[i];
                      }
                      for(let i = 1; i < linesFoundIndex.length; i++){// compare end
                        if(Math.abs(arr[linesFoundIndex[i]].end2 - ranges2[actualPosition3].end) < Math.abs(arr[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = linesFoundIndex[i];
                      }
                    }
                    actualPosition3 = lineIndex;
                    if(actualPosition3 === -1) actualPosition3 = 0;
                    arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                    // // method 4
                    // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                    // actualPosition3Before = actualPosition3;
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                    // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                    // let lineIndex = -1;
                    // if(linesAssociated && linesAssociated.length > 0){// overriding method
                    //   // actualPosition3 = linesAssociated[0].index;
                    //   lineIndex = linesAssociated[0].index;
                    //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                    //     if(Math.abs(linesAssociated[i].start2 - rangesMatched2[actualPosition3].start) <= Math.abs(arr[lineIndex].start2 - rangesMatched2[actualPosition3].start)) lineIndex = linesAssociated[i].index;
                    //     // if(Math.abs(linesAssociated[i].start2 - ranges2[actualPosition3].start) <= Math.abs(linesAssociated[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = i;
                    //   }
                    //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                    //     if(Math.abs(linesAssociated[i].end2 - rangesMatched2[actualPosition3].end) <= Math.abs(arr[lineIndex].end2 - rangesMatched2[actualPosition3].end)) lineIndex = linesAssociated[i].index;
                    //     // if(Math.abs(linesAssociated[i].end2 - ranges2[actualPosition3].end) <= Math.abs(linesAssociated[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = i;
                    //   }
                    // }
                    // actualPosition3 = lineIndex;// actually + 1 should not be there but have been added for no reason to make it exact
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                    // // arr.length>0 && linesAssociated.length>0?scrollToIndex = arr[linesAssociated[actualPosition3].index].y:scrollToIndex = 0;

                    // // method 5
                    // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);// old method
                    // actualPosition3Before = actualPosition3;
                    // if(actualPosition3 === -1) actualPosition3 = 0;
                    // (ranges2[actualPosition3].y)?scrollToIndex = ranges2[actualPosition3].y:scrollToIndex = 0;

                  }
                  if(scrollToIndex === undefined) scrollToIndex = 0;
                  // alert('scrollToIndex third: ' + scrollToIndex + ' arr: ' + arr.length + ' arr full: ' + scrollToIndexCordStyled2.length);
                }

                if(initials.isContentFlow && !arr.length>0){//should run only when onTextLayout does not run mostly on web
                // if(initials.measured || initials.measuredChar){
                let actualPositionFirst = scrollToIndexCordStyled3.findLastIndex((item) => item.index === 0);
                let actualPositionLast = scrollToIndexCordStyled3.findLastIndex((item) => item.index === ranges2.length-1);
                let actualPosition4 = scrollToIndexCordStyled3.findLastIndex((item) => item.index === position);
                // alert('display position just before actualPosition: ' + position);
                // alert('display actualPosition: ' + actualPosition4);
                if(actualPosition4 === -1) actualPosition4 = 0;
                let scrollToIndexPrev = scrollToIndex;//the view onLayout values
                // scrollToIndexCordStyled3.length>0?scrollToIndex = Math.floor(widthCum({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast}) / scrollToIndexCordStyled[scrollToIndexCordStyled.length-1].width) * AllCharsLayout[0].height:scrollToIndex = 0;
                scrollToIndexCordStyled3.length>0?scrollToIndex = Math.floor((lineCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast})) * AllCharsLayout[0].height):scrollToIndex = 0;
                //method 1
                // if(scrollToIndex !== 0){
                //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                //   scrollToIndex = scrollToIndex - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                // }
                //method 2
                // if(scrollToIndexPrev !== 0){
                //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                //   scrollToIndex = scrollToIndexPrev - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                // }
                // alert('scrollToIndex fourth: ' + scrollToIndex);
                // }
                }

                enableFormatting?(ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                // enableFormatting?refStyled2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false}):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
              }else{
                enableFormatting?(refFlatList.current?.scrollToIndex({index: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
              }
            }else{
              if(options.view.toLowerCase() === 'commented'){
                if(useScrollView){
                  let actualPosition = scrollToIndexCordCommented.findLastIndex((item) => item.index === position);
                  // alert('display commented position just before actualPosition: ' + position);
                  // alert('display commented actualPosition: ' + actualPosition);
                  if(actualPosition === -1) actualPosition = 0;
                  scrollToIndexCordCommented.length>0?scrollToIndex = scrollToIndexCordCommented[actualPosition].y:scrollToIndex = 0;
                  // scrollToIndex = ref.current?.childNodes[0].childNodes[0].childNodes[position].offsetTop;
                  
                  // alert('scrollToIndex first: ' + scrollToIndex);
                  // let actualPosition2 = refCommented.findLastIndex((item) => item.index === position);
                  // // alert('display position just before actualPosition2: ' + position);
                  // // alert('display actualPosition2: ' + actualPosition2);
                  // if(actualPosition2 === -1) actualPosition2 = 0;
                  // // refCommented.length>0?refCommented[actualPosition2].ref.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                  // refCommented.length>0?refCommented[actualPosition2].ref.current.measureLayout(ref.current, (left, top, width, height)=>{ scrollToIndex = top }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                  // alert('scrollToIndex second: ' + scrollToIndex);
                  
                  let actualPosition3Before;
                  let ranges2;
                  // ranges2 = rangesCommented2;
                  ranges2 = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;

                  let arrFull = scrollToIndexCordCommented2;
                  let arrPartial = scrollToIndexCordCommented2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                  let arr2;
                  let arrNew = [];
                  if(initials.isContentPartial){
                    arr2 = arrPartial;
                  }else{
                    arr2 = arrFull;
                  }
                  // let arr = arr2;
                  let arr = initials.arr.length > 1?initials.arr:arr2.length > 1?arr2:arrFull;
                  // let arr = arrFull;
                  
                  // arr = [
                  //   {start: 0, end: 25, y: 10, words: ['<c1>'], rangesAssociated: [{start: 0, end: 4}], rangesAssociated2: [{start: 0, end: 4}]},
                  //   {start: 25, end: 50, y: 32, words: ['<p1>', '"This', 'is', 'a', 'house', 'of'], rangesAssociated: [{start: 4, end: 6}, {start: 6, end: 10}, {start: 10, end: 61}, {start: 61, end: 63}], rangesAssociated2: [{start: 4, end: 6}, {start: 6, end: 10}, {start: 10, end: 61}, {start: 61, end: 63}]},
                  //   {start: 50, end: 75, y: 64, words: ['Hell..and', 'i', 'looked', 'over', 'there'], rangesAssociated: [{start: 63, end: 90}, {start: 90, end: 92}, {start: 92, end: 104}], rangesAssociated2: [{start: 63, end: 90}, {start: 90, end: 92}, {start: 92, end: 104}]},
                  //   {start: 75, end: 100, y: 96, words: ['and', 'like', 'a', 'great', 'big', 'cellar', 'or'], rangesAssociated: [{start: 92, end: 104}, {start: 104, end: 106}, {start: 106, end: 135}], rangesAssociated2: [{start: 92, end: 104}, {start: 104, end: 106}, {start: 106, end: 135}]},
                  //   {start: 100, end: 125, y: 128, words: ['big', 'walls', 'down', 'beneath', 'a'], rangesAssociated: [{start: 106, end: 135}, {start: 135, end: 137}, {start: 137, end: 156}], rangesAssociated2: [{start: 106, end: 135}, {start: 135, end: 137}, {start: 137, end: 156}]},
                  //   {start: 125, end: 150, y: 160, words: ['great', 'big', 'cave', 'and', 'great'], rangesAssociated: [{start: 137, end: 156}], rangesAssociated2: [{start: 137, end: 156}]},
                  //   {start: 150, end: 175, y: 192, words: ['i', 'am', 'going', 'to', 'school', 'to', 'celebrate', 'the', 'fact', 'that'], rangesAssociated: [{start: 156, end: 176}], rangesAssociated2: [{start: 156, end: 176}]},
                  //   {start: 175, end: 200, y: 224, words: ['i', 'won', 'the', 'lottery', 'yesterday'], rangesAssociated: [{start: 176, end: 180}], rangesAssociated2: [{start: 176, end: 180}]},
                  //   {start: 225, end: 250, y: 256, words: ['in', 'the', 'morning'], rangesAssociated: [{start: 180, end: 188}], rangesAssociated2: [{start: 180, end: 188}]},
                  // ];
                  if(initials.isContentFlow){
                    let actualPosition3;
                    if(initials.useLineByLine){
                      actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                      // alert('display position just before actualPosition: ' + position);
                      // alert('display actualPosition: ' + actualPosition3);
                      if(actualPosition3 === -1) actualPosition3 = 0;
                      arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                    }else{
                      // method 1
                      // actualPosition3 = arr.findIndex((item, index) => item.start >= ranges2[position].start && item.start <= ranges2[position].end);
                      // actualPosition3 = arr.findLastIndex((item, index) => ranges2[position].start >= item.start);//really bad to use
                      // actualPosition3 = arr.findIndex((item, index) => ranges2[position].start >= item.start && ranges2[position].start <= item.end);
                      // actualPosition3 = arr.findIndex((item, index) => (ranges2[position].start >= item.start && ranges2[position].start <= item.end) || (item.start >= ranges2[position].start && item.start <= ranges2[position].end));//combined with the first method
                      // alert('display position just before actualPosition: ' + position);
                      // alert('display actualPosition: ' + actualPosition3);
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                      
                      // // method 2
                      // // pick one line more closer to the start of the range
                      // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                      // let line;
                      // if(linesAssociated.length > 0){
                      //   line = linesAssociated[0];
                      //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                      //     if(Math.abs(linesAssociated[i].start - ranges2[actualPosition3].start) < Math.abs(line.start - ranges2[actualPosition3].start)) line = linesAssociated[i];
                      //   }
                      //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                      //     if(Math.abs(linesAssociated[i].end - ranges2[actualPosition3].end) < Math.abs(line.end - ranges2[actualPosition3].end)) line = linesAssociated[i];
                      //   }

                      //   // let f = linesAssociated.filter(v=>ranges2[actualPosition3].start >= v.start && ranges2[actualPosition3].start <= v.end);
                      //   // if(f.length > 0) line = f[0];
                      // }
                      // line?scrollToIndex = line.y:scrollToIndex = 0;
                      
                      // if(line){
                      //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: ' + line.start + ' - ' + line.end);
                      // }else{
                      //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: null');
                      // }

                      // // method 3
                      // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                      // actualPosition3Before = actualPosition3;
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                      // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                      // let rangeText = initials.content.toString().slice(ranges2[actualPosition3].start, ranges2[actualPosition3].end);
                      // rangeText = rangeText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
                      //   return '';
                      // });
                      // rangeText = rangeText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
                      //   return ' ';
                      // });
                      // rangeText = rangeText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
                      //   return '';
                      // });
                      // let rangeWords = rangeText.split(' ').filter(v=>v.toString().trim() !== '');
                      // let flatLine = [];//flatten the lines into one dimensional array
                      // for(let i = 0; i < arr.length; i++){
                      //   for(let j = 0; j < arr[i].words.length; j++){
                      //     flatLine.push(arr[i].words[j]);
                      //     // lineWordsMerge = lineWordsMerge + arr[i].words[j];
                      //   }
                      // }
                      // console.log(flatLine);
                      // console.log(rangeWords);
                      // console.log('searching for a match.............');
                      // let firstWordMatchIndex = findMatches(rangeWords, flatLine, {});
                      // // alert('outer while loop finished or exited');
                      // // alert(firstWordMatchIndex.map(v=>v).join(', '));
                      // // console.log('continue...............');
                      // // use the firstWordMatchIndex to determine the line to scroll to
                      // let lineIndex = -1;
                      // let linesFoundIndex = [];
                      // for(let j = 0; j < firstWordMatchIndex.length; j++){
                      //   let wordCount = 0;
                      //   let i = 0;
                      //   while(i < arr.length){
                      //     wordCount = wordCount + arr[i].words.length;
                      //     // console.log('i: ' + i + ' wordCount: ' + wordCount);
                      //     if(wordCount <= firstWordMatchIndex[j]){
                      //       i = i + 1;
                      //     }else{
                      //       // lineIndex = i - 1;
                      //       lineIndex = i;
                      //       i = arr.length;
                      //     }
                      //   }
                      //   linesFoundIndex.push(lineIndex);
                      // }
                      // // alert('linesFoundIndex');
                      // // alert(linesFoundIndex.map(v=>v).join(', '));
                      // // console.log('lines found --------------------');
                      // lineIndex = -1;
                      // if(linesFoundIndex.length > 0){
                      //   lineIndex = linesFoundIndex[0];
                      //   for(let i = 1; i < linesFoundIndex.length; i++){// compare start
                      //     if(Math.abs(arr[linesFoundIndex[i]].start2 - ranges2[actualPosition3].start) < Math.abs(arr[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = linesFoundIndex[i];
                      //   }
                      //   for(let i = 1; i < linesFoundIndex.length; i++){// compare end
                      //     if(Math.abs(arr[linesFoundIndex[i]].end2 - ranges2[actualPosition3].end) < Math.abs(arr[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = linesFoundIndex[i];
                      //   }
                      // }
                      // actualPosition3 = lineIndex;
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                      
                      // // method 4
                      // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                      // actualPosition3Before = actualPosition3;
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                      // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                      // let lineIndex = -1;
                      // if(linesAssociated && linesAssociated.length > 0){// overriding method
                      //   // actualPosition3 = linesAssociated[0].index;
                      //   lineIndex = linesAssociated[0].index;
                      //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                      //     if(Math.abs(linesAssociated[i].start2 - rangesMatched2[actualPosition3].start) <= Math.abs(arr[lineIndex].start2 - rangesMatched2[actualPosition3].start)) lineIndex = linesAssociated[i].index;
                      //     // if(Math.abs(linesAssociated[i].start2 - ranges2[actualPosition3].start) <= Math.abs(linesAssociated[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = i;
                      //   }
                      //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                      //     if(Math.abs(linesAssociated[i].end2 - rangesMatched2[actualPosition3].end) <= Math.abs(arr[lineIndex].end2 - rangesMatched2[actualPosition3].end)) lineIndex = linesAssociated[i].index;
                      //     // if(Math.abs(linesAssociated[i].end2 - ranges2[actualPosition3].end) <= Math.abs(linesAssociated[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = i;
                      //   }
                      // }
                      // actualPosition3 = lineIndex;// actually + 1 should not be there but have been added for no reason to make it exact
                      // if(actualPosition3 === -1) actualPosition3 = 0;
                      // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                      // // arr.length>0 && linesAssociated.length>0?scrollToIndex = arr[linesAssociated[actualPosition3].index].y:scrollToIndex = 0;

                      // method 5
                      actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);// old method
                      actualPosition3Before = actualPosition3;
                      if(actualPosition3 === -1) actualPosition3 = 0;
                      (ranges2[actualPosition3].y)?scrollToIndex = ranges2[actualPosition3].y:scrollToIndex = 0;

                    }

                    if(scrollToIndex === undefined) scrollToIndex = 0;
                    // alert('scrollToIndex third: ' + scrollToIndex);
                  }

                  if(initials.isContentFlow && !arr.length>0){//should run only when onTextLayout does not run mostly on web
                  // if(initials.measured || initials.measuredChar){
                    let actualPositionFirst = scrollToIndexCordCommented3.findLastIndex((item) => item.index === 0);
                    let actualPositionLast = scrollToIndexCordCommented3.findLastIndex((item) => item.index === ranges2.length-1);
                    let actualPosition4 = scrollToIndexCordCommented3.findLastIndex((item) => item.index === position);
                    // alert('display position just before actualPosition: ' + position);
                    // alert('display actualPosition: ' + actualPosition4);
                    if(actualPosition4 === -1) actualPosition4 = 0;
                    let scrollToIndexPrev = scrollToIndex;//the view onLayout values
                    // scrollToIndexCordCommented3.length>0?scrollToIndex = Math.floor(widthCum({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast}) / scrollToIndexCordCommented[scrollToIndexCordCommented.length-1].width) * AllCharsLayout[0].height:scrollToIndex = 0;
                    scrollToIndexCordCommented3.length>0?scrollToIndex = Math.floor((lineCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast})) * AllCharsLayout[0].height):scrollToIndex = 0;
                    //method 1
                    // if(scrollToIndex !== 0){
                    //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                    //   scrollToIndex = scrollToIndex - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                    // }
                    //method 2
                    // if(scrollToIndexPrev !== 0){
                    //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                    //   scrollToIndex = scrollToIndexPrev - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                    // }
                    // alert('scrollToIndex fourth: ' + scrollToIndex);
                  // }
                  }
                  
                  enableFormatting?(ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                  // enableFormatting?refCommented2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false}):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                }else{
                  enableFormatting?(refFlatList.current?.scrollToIndex({index: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                }
              }else{
                if(options.view.toLowerCase() === 'selected'){
                  if(useScrollView){
                    let actualPosition = scrollToIndexCordSelected.findLastIndex((item) => item.index === position);
                    // alert('display selected position just before actualPosition: ' + position);
                    // alert('display selected actualPosition: ' + actualPosition);
                    if(actualPosition === -1) actualPosition = 0;
                    scrollToIndexCordSelected.length>0?scrollToIndex = scrollToIndexCordSelected[actualPosition].y:scrollToIndex = 0;
                    
                    // alert('scrollToIndex first: ' + scrollToIndex);
                    // let actualPosition2 = refSelected.findLastIndex((item) => item.index === position);
                    // // alert('display position just before actualPosition2: ' + position);
                    // // alert('display actualPosition2: ' + actualPosition2);
                    // if(actualPosition2 === -1) actualPosition2 = 0;
                    // // refSelected.length>0?refSelected[actualPosition2].ref.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                    // refSelected.length>0?refSelected[actualPosition2].ref.current.measureLayout(ref.current, (left, top, width, height)=>{ scrollToIndex = top }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
                    // // alert('scrollToIndex second: ' + scrollToIndex);
    
                    let actualPosition3Before;
                    let ranges2;
                    ranges2 = rangesSelected2;
                    // ranges2 = initials.ranges2.length > 1?initials.ranges2:initials.useScrollView?initials.scrollViewData:initials.flatListData;

                    let arrFull = scrollToIndexCordSelected2;
                    let arrPartial = scrollToIndexCordSelected2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                    let arr2;
                    let arrNew = [];
                    if(initials.isContentPartial){
                      arr2 = arrPartial;
                    }else{
                      arr2 = arrFull;
                    }
                    // let arr = arr2;
                    // let arr = initials.arr.length > 1?initials.arr:arr2.length > 1?arr2:arrFull;
                    // let arr = arrFull;

                    // reduce lines search space
                    let arr = [];
                    for(let i = arrFull.length -1; i >= 0; i--){
                      let f = arr.findIndex(v=>v.index === arrFull[i].index);
                      if(f === -1){arr.push(arrFull[i])};
                    }
                    arr = arr.sort(compareFnIndex);

                    if(initials.isContentFlow){
                      let actualPosition3;
                      if(initials.useLineByLine){
                        actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                        // alert('display position just before actualPosition: ' + position);
                        // alert('display actualPosition: ' + actualPosition3);
                        if(actualPosition3 === -1) actualPosition3 = 0;
                        arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                      }else{
                        // // method 1
                        // // actualPosition3 = arr.findIndex((item, index) => item.start >= ranges2[position].start && item.start <= ranges2[position].end);
                        // // actualPosition3 = arr.findLastIndex((item, index) => ranges2[position].start >= item.start);
                        // actualPosition3 = arr.findIndex((item, index) => ranges2[position].start >= item.start && ranges2[position].start <= item.end);
                        // // alert('display position just before actualPosition: ' + position);
                        // // alert('display actualPosition: ' + actualPosition3);
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;

                        // // method 2
                        // // pick one line more closer to the start of the range
                        // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                        // let line;
                        // if(linesAssociated.length > 0){
                        //   line = linesAssociated[0];
                        //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                        //     if(Math.abs(linesAssociated[i].start - ranges2[actualPosition3].start) < Math.abs(line.start - ranges2[actualPosition3].start)) line = linesAssociated[i];
                        //   }
                        //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                        //     if(Math.abs(linesAssociated[i].end - ranges2[actualPosition3].end) < Math.abs(line.end - ranges2[actualPosition3].end)) line = linesAssociated[i];
                        //   }

                        //   // let f = linesAssociated.filter(v=>ranges2[actualPosition3].start >= v.start && ranges2[actualPosition3].start <= v.end);
                        //   // if(f.length > 0) line = f[0];
                        // }
                        // line?scrollToIndex = line.y:scrollToIndex = 0;
                        
                        // if(line){
                        //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: ' + line.start + ' - ' + line.end);
                        // }else{
                        //   alert(linesAssociated.map(v=>v.start.toString() + ' - ' + v.end.toString()).join(', ') + ' ** ' + ranges2[actualPosition3].start + ' - ' + ranges2[actualPosition3].end + ' LINE PICKED: null');
                        // }

                        // method 3
                        actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                        actualPosition3Before = actualPosition3;
                        if(actualPosition3 === -1) actualPosition3 = 0;
                        // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                        // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                        let rangeText = initials.content.toString().slice(ranges2[actualPosition3].start, ranges2[actualPosition3].end);
                        rangeText = rangeText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
                          return '';
                        });
                        rangeText = rangeText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
                          return ' ';
                        });
                        rangeText = rangeText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
                          return '';
                        });
                        let rangeWords = rangeText.split(' ').filter(v=>v.toString().trim() !== '');
                        let flatLine = [];//flatten the lines into one dimensional array
                        for(let i = 0; i < arr.length; i++){
                          for(let j = 0; j < arr[i].words.length; j++){
                            flatLine.push(arr[i].words[j]);
                            // lineWordsMerge = lineWordsMerge + arr[i].words[j];
                          }
                        }
                        console.log(flatLine);
                        console.log(rangeWords);
                        console.log('searching for a match.............');
                        let firstWordMatchIndex = findMatches(rangeWords, flatLine, {});
                        // alert('outer while loop finished or exited');
                        // alert(firstWordMatchIndex.map(v=>v).join(', '));
                        // console.log('continue...............');
                        // use the firstWordMatchIndex to determine the line to scroll to
                        let lineIndex = -1;
                        let linesFoundIndex = [];
                        for(let j = 0; j < firstWordMatchIndex.length; j++){
                          let wordCount = 0;
                          let i = 0;
                          while(i < arr.length){
                            wordCount = wordCount + arr[i].words.length;
                            // console.log('i: ' + i + ' wordCount: ' + wordCount);
                            if(wordCount <= firstWordMatchIndex[j]){
                              i = i + 1;
                            }else{
                              // lineIndex = i - 1;
                              lineIndex = i;
                              i = arr.length;
                            }
                          }
                          linesFoundIndex.push(lineIndex);
                        }
                        // alert('linesFoundIndex');
                        // alert(linesFoundIndex.map(v=>v).join(', '));
                        // console.log('lines found --------------------');
                        lineIndex = -1;
                        if(linesFoundIndex.length > 0){
                          lineIndex = linesFoundIndex[0];
                          for(let i = 1; i < linesFoundIndex.length; i++){// compare start
                            if(Math.abs(arr[linesFoundIndex[i]].start2 - ranges2[actualPosition3].start) < Math.abs(arr[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = linesFoundIndex[i];
                          }
                          for(let i = 1; i < linesFoundIndex.length; i++){// compare end
                            if(Math.abs(arr[linesFoundIndex[i]].end2 - ranges2[actualPosition3].end) < Math.abs(arr[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = linesFoundIndex[i];
                          }
                        }
                        actualPosition3 = lineIndex;
                        if(actualPosition3 === -1) actualPosition3 = 0;
                        arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                        
                        // // method 4
                        // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);
                        // actualPosition3Before = actualPosition3;
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>a.start === ranges2[actualPosition3].start && a.end === ranges2[actualPosition3].end) !== -1);
                        // let linesAssociated = arr.filter(v=>v.rangesAssociated2.findIndex(a=>ranges2[actualPosition3].start >= a.start && ranges2[actualPosition3].end <= a.end) !== -1);
                        // let lineIndex = -1;
                        // if(linesAssociated && linesAssociated.length > 0){// overriding method
                        //   // actualPosition3 = linesAssociated[0].index;
                        //   lineIndex = linesAssociated[0].index;
                        //   for(let i = 1; i < linesAssociated.length; i++){// compare start
                        //     if(Math.abs(linesAssociated[i].start2 - rangesMatched2[actualPosition3].start) <= Math.abs(arr[lineIndex].start2 - rangesMatched2[actualPosition3].start)) lineIndex = linesAssociated[i].index;
                        //     // if(Math.abs(linesAssociated[i].start2 - ranges2[actualPosition3].start) <= Math.abs(linesAssociated[lineIndex].start2 - ranges2[actualPosition3].start)) lineIndex = i;
                        //   }
                        //   for(let i = 1; i < linesAssociated.length; i++){// compare end
                        //     if(Math.abs(linesAssociated[i].end2 - rangesMatched2[actualPosition3].end) <= Math.abs(arr[lineIndex].end2 - rangesMatched2[actualPosition3].end)) lineIndex = linesAssociated[i].index;
                        //     // if(Math.abs(linesAssociated[i].end2 - ranges2[actualPosition3].end) <= Math.abs(linesAssociated[lineIndex].end2 - ranges2[actualPosition3].end)) lineIndex = i;
                        //   }
                        // }
                        // actualPosition3 = lineIndex;// actually + 1 should not be there but have been added for no reason to make it exact
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // arr.length>0?scrollToIndex = arr[actualPosition3].y:scrollToIndex = 0;
                        // // arr.length>0 && linesAssociated.length>0?scrollToIndex = arr[linesAssociated[actualPosition3].index].y:scrollToIndex = 0;

                        // // method 5
                        // actualPosition3 = ranges2.findLastIndex((item, index) => item.index === position);// old method
                        // actualPosition3Before = actualPosition3;
                        // if(actualPosition3 === -1) actualPosition3 = 0;
                        // (ranges2[actualPosition3].y)?scrollToIndex = ranges2[actualPosition3].y:scrollToIndex = 0;

                      }
                      
                      if(scrollToIndex === undefined) scrollToIndex = 0;
                      // alert('scrollToIndex third: ' + scrollToIndex);
                    }

                    if(initials.isContentFlow && !arr.length>0){//should run only when onTextLayout does not run mostly on web
                    // if(initials.measured || initials.measuredChar){
                      let actualPositionFirst = scrollToIndexCordSelected3.findLastIndex((item) => item.index === 0);
                      let actualPositionLast = scrollToIndexCordSelected3.findLastIndex((item) => item.index === ranges2.length-1);
                      let actualPosition4 = scrollToIndexCordSelected3.findLastIndex((item) => item.index === position);
                      // alert('display position just before actualPosition: ' + position);
                      // alert('display actualPosition: ' + actualPosition4);
                      if(actualPosition4 === -1) actualPosition4 = 0;
                      let scrollToIndexPrev = scrollToIndex;//the view onLayout values
                      // scrollToIndexCordSelected3.length>0?scrollToIndex = Math.floor(widthCum({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast}) / scrollToIndexCordSelected[scrollToIndexCordSelected.length-1].width) * AllCharsLayout[0].height:scrollToIndex = 0;
                      scrollToIndexCordSelected3.length>0?scrollToIndex = Math.floor((lineCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast})) * AllCharsLayout[0].height):scrollToIndex = 0;
                      //method 1
                      // if(scrollToIndex !== 0){
                      //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                      //   scrollToIndex = scrollToIndex - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                      // }
                      //method 2
                      // if(scrollToIndexPrev !== 0){
                      //   let r = tagCount({position, actualPosition: actualPosition4, actualPositionFirst, actualPositionLast});
                      //   scrollToIndex = scrollToIndexPrev - (r.tag + r.nonGap + r.gap - 1) * AllCharsLayout[0].height;
                      // }
                      // alert('scrollToIndex fourth: ' + scrollToIndex);
                    // }
                    }

                    enableFormatting?(ref.current?.scrollTo({x: 0, y: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                    // enableFormatting?(refSelected2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                  }else{
                    enableFormatting?(refFlatList.current?.scrollToIndex({index: scrollToIndex, animated: false})):ref2.current?.scrollTo({x: 0, y: scrollToIndex, animated: false});
                  }
                }
              }
            }
          // }else{
            
          // }
        }

        // console.log('before setting to []');
        // console.log(scrollToIndexCordSelected);
        // console.log(scrollToIndexCordMatches);
        // console.log(scrollToIndexCordStyled);
        // console.log(scrollToIndexCordCommented);
        // scrollToIndexCordSelected = [];
        // scrollToIndexCordMatches = [];
        // scrollToIndexCordStyled = [];
        // scrollToIndexCordCommented = [];

        // console.log(refSelected);
        // console.log(refMatches);
        // console.log(refStyled);
        // console.log(refCommented);
        // refSelected = [];
        // refMatches = [];
        // refStyled = [];
        // refCommented = [];

        // alert(position + ' - ' + scrollToIndex);
        // alert('timeout');
      }, timeout);
      
    }
    return;
  }//.........end of doScroll function.............

  const onLayoutTest = (e) => {
    let { x, y, width, height} = e.nativeEvent.layout;
    // console.log(x, y, width, height, Dimensions.get('window').width, Dimensions.get('window').height);
    // alert('x: '+x+', y: '+y+', width: '+width+', height: '+height+', windowWidth: '+Dimensions.get('window').width+', windowHeight: '+Dimensions.get('window').height);
    if(y >= 0 && height > 0) scrollToIndex.push({x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
    // setScrollToIndexTestCord([...scrollToIndexTestCord, {x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height}]);
  }
  const onLayout = (e, index, char) => {
    let { x, y, width, height} = e.nativeEvent.layout;
    // if(characterCheck) scrollToIndexCord ={x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
    // if(y >= 0 && height >= 0){}
    // scrollToIndexCord.push({index, char, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
    if(y >= 0 && height > 0 && width > 0) AllCharsLayout.push({index, char, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
  }
  const onLayoutMain = (e) => {
    let { x, y, width, height} = e.nativeEvent.layout;
    // console.log(x, y, width, height, Dimensions.get('window').width, Dimensions.get('window').height);
    // alert('x: '+x+', y: '+y+', width: '+width+', height: '+height+', windowWidth: '+Dimensions.get('window').width+', windowHeight: '+Dimensions.get('window').height);
    // setScrollToIndexCord([...scrollToIndexCord, {x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height}]);
    if((height !== 0)) scrollToIndexCordMain ={x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
    // scrollToIndexCord ={x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
  }
  const handleResetTextHOC = (view, currentView, options) => {
    //bogos function. not working as initially thought.
    // if(view.toLowerCase() === 'selected' && currentView.toLowerCase() === 'selected'){
    //   if(scrollToIndexCordSelected.length>0) scrollToIndexCordSelected = [];
    // };
    // if(view.toLowerCase() === 'matches' && currentView.toLowerCase() === 'matches'){
    //   if(scrollToIndexCordMatches.length>0) scrollToIndexCordMatches = [];
    // };
    // if(view.toLowerCase() === 'styled' && currentView.toLowerCase() === 'styled'){
    //   if(scrollToIndexCordStyled.length>0) scrollToIndexCordStyled = [];
    // };
    // if(view.toLowerCase() === 'commented' && currentView.toLowerCase() === 'commented'){
    //   if(scrollToIndexCordCommented.length>0) scrollToIndexCordCommented = [];
    // };

    // scrollToIndexCordSelected = [];
    // scrollToIndexCordMatches = [];
    // scrollToIndexCordStyled = [];
    // scrollToIndexCordCommented = [];
    
  }
  const onLayoutMain2 = (e, index, start, end, options, view, currentView) => {
    if(view.toLowerCase() === 'selected'){
      if(index === 0) alert('in onLayoutMain2: for chapter: ' + options.chapter + ' ' + initials.content);
      // checkMeasurement({reason: 'options.view'});
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'onLayoutMain2'});
    }

    // console.log(e);
    // console.log(index + '-' + start + '-' + end + '-' + view + '-' + currentView);
    let { x, y, width, height} = e.nativeEvent.layout;
    // console.log(x, y, width, height, Dimensions.get('window').width, Dimensions.get('window').height);
    // alert('x: '+x+', y: '+y+', width: '+width+', height: '+height+', windowWidth: '+Dimensions.get('window').width+', windowHeight: '+Dimensions.get('window').height);
    // setScrollToIndexCord([...scrollToIndexCord, {x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height}]);
    
    // if(view.toLowerCase() === 'selected') scrollToIndexCordSelected.push({index, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
    // if(view.toLowerCase() === 'matches') scrollToIndexCordMatches.push({index, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
    // if(view.toLowerCase() === 'styled') scrollToIndexCordStyled.push({index, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
    // if(view.toLowerCase() === 'commented') scrollToIndexCordCommented.push({index, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});

    // if(index === 0 || index === 1) alert('onLayoutMain2: y: ' + y + ' height: ' + height);
    if(view.toLowerCase() === 'selected'){
      initials.selectedMeasuredCounter = initials.selectedMeasuredCounter + 1;
      if(y >= 0 && height >= 0){
      scrollToIndexCordSelected.push({index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      // initials.measured = true; setMeasured(initials.measured);
      // initials.selectedMeasuredCounter = initials.selectedMeasuredCounter + 1;
      }else{
      scrollToIndexCordSelectedOthers.push({index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      }
      if(initials.selectedMeasuredCounter === rangesSelected2.length){
        // alert(initials.selectedMeasuredCounter + ' - ' + rangesSelected2.length + ' - ' + refSelected.length + ' - ' + SelectedComponents.length + ' :MEASURED Y: ' + scrollToIndexCordSelected.map(v=>v.y).join(', ') + ' :MEASURED Y Others: ' + scrollToIndexCordSelectedOthers.map(v=>v.y).join(', '));
        // initials.selectedMeasuredCounter = 0;
        // // initials.measured = true; setMeasured(initials.measured);
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'onLayoutMain2'});
        // // initials.selectedMeasuredCounter = 0;
        // sObj.displayContentChange = sObj.displayContentChange + 1;
      }
    }
    if(view.toLowerCase() === 'matches'){
      initials.matchesMeasuredCounter = initials.matchesMeasuredCounter + 1;
      if(y >= 0 && height >= 0){
      scrollToIndexCordMatches.push({index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      // initials.measured = true; setMeasured(initials.measured);
      // initials.matchesMeasuredCounter = initials.matchesMeasuredCounter + 1;
      }else{
      scrollToIndexCordMatchesOthers.push({index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      }
      if(initials.matchesMeasuredCounter === rangesMatched2.length){
        // alert(initials.matchesMeasuredCounter + ' - ' + rangesMatched2.length + ' - ' + refMatches.length + ' - ' + MatchesComponents.length + ' :MEASURED Y: ' + scrollToIndexCordMatches.map(v=>v.y).join(', ') + ' :MEASURED Y Others: ' + scrollToIndexCordMatchesOthers.map(v=>v.y).join(', '));
        // initials.matchesMeasuredCounter = 0;
        // // initials.measured = true; setMeasured(initials.measured);
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'onLayoutMain2'});
        // // initials.matchesMeasuredCounter = 0;
        // sObj.displayContentChange = sObj.displayContentChange + 1;
      }
    }
    if(view.toLowerCase() === 'styled'){
      initials.styledMeasuredCounter = initials.styledMeasuredCounter + 1;
      // console.log('onLayoutMain2: ' + initials.styledMeasuredCounter + ' and ' + rangesStyled2.length + ' and ' + StyledComponents.length);
      if(y >= 0 && height >= 0){
      scrollToIndexCordStyled.push({index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      // scrollToIndexCordStyled.splice(index, 1, {index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      // initials.measured = true; setMeasured(initials.measured); /*selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'onLayoutMain2'});*/
      
      // initials.styledMeasuredCounter = initials.styledMeasuredCounter + 1;
      // console.log(rangesStyled2);
      // console.log(refStyled);
      // console.log(StyledComponents);
      
      }else{
      scrollToIndexCordStyledOthers.push({index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      }
      if(initials.styledMeasuredCounter === rangesStyled2.length){
        // alert(initials.styledMeasuredCounter + ' - ' + rangesStyled2.length + ' - ' + refStyled.length + ' - ' + StyledComponents.length + ' :MEASURED Y: ' + scrollToIndexCordStyled.map(v=>v.y).join(', ')  + ' :MEASURED Y Others: ' + scrollToIndexCordStyledOthers.map(v=>v.y).join(', '));
        // initials.styledMeasuredCounter = 0;
        // setTimeout(()=>{alert('running after 5 seconds');
        // // initials.measured = true; setMeasured(initials.measured);
        // if(sObj.displayContentChange === 0) selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'onLayoutMain2'});
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'onLayoutMain2'});// this may help clean the selection so in future consider uncommenting
        // // initials.styledMeasuredCounter = 0;
        // sObj.displayContentChange = sObj.displayContentChange + 1;
        // }, 5000)
      }
    }
    if(view.toLowerCase() === 'commented'){
      initials.commentedMeasuredCounter = initials.commentedMeasuredCounter + 1;
      if(y >= 0 && height > 0){
      scrollToIndexCordCommented.push({index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      // initials.measured = true; setMeasured(initials.measured);
      // initials.commentedMeasuredCounter = initials.commentedMeasuredCounter + 1;
      }else{
      scrollToIndexCordCommentedOthers.push({index, start, end, x, y, width, height, title: item.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      }
      if(initials.commentedMeasuredCounter === rangesCommented2.length){
        // alert(initials.commentedMeasuredCounter + ' - ' + rangesCommented2.length + ' - ' + refCommented.length + ' - ' + CommentedComponents.length + ' :MEASURED Y: ' + scrollToIndexCordCommented.map(v=>v.y).join(', ') + ' :MEASURED Y Others: ' + scrollToIndexCordCommentedOthers.map(v=>v.y).join(', '));
        
        // let myRefs = [];
        // for(let k=0;k<refCommented.length;k++){
        //   if(myRefs.findLastIndex(v=>v.start===refCommented[k].start && v.end===refCommented[k].end) === -1){
        //     // myRefs.push(refCommented[k]);
        //     if(refCommented[k].ref.current !== null){
        //       // refSub.current.measure((fx, fy, width, height, px, py)=>{ scrollToIndex = fy }, ()=>scrollToIndex = 0 ):scrollToIndex = 0;
        //       refCommented[k].ref.current.measureLayout(refCommented[k].ref.current,
        //         (left, top, w, h)=>{
        //           let x = left; let y = top; let width = w; let height = h;
        //           myRefs.push({index: refCommented[k].index, start: refCommented[k].start, end: refCommented[k].end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e: refCommented[k].ref.current, ref: refCommented[k].ref});
        //         },
        //         ()=>{
        //           let x = 0; let y = 0; let width = 0; let height = 0;
        //           myRefs.push({index: refCommented[k].index, start: refCommented[k].start, end: refCommented[k].end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height, e: refCommented[k].ref.current, ref: refCommented[k].ref});
        //         }
        //       );
        //     }
        //   }
        // };
        // if(myRefs.length > 0) refCommented = myRefs;

        // console.log('-------in onLayountMain2 last------------')
        // console.log(refCommented);
        // console.log(myRefs);
        // console.log(rangesCommented2);

        // initials.commentedMeasuredCounter = 0;
        // // initials.measured = true; setMeasured(initials.measured);
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'onLayoutMain2'});
        // // initials.commentedMeasuredCounter = 0;
        // sObj.displayContentChange = sObj.displayContentChange + 1;
      }
    }

    // if((height !== 0) && view.toLowerCase() === 'selected') scrollToIndexCordSelected[index] = {index, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
    // if((height !== 0) && view.toLowerCase() === 'matches') scrollToIndexCordMatches[index] = {index, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
    // if((height !== 0) && view.toLowerCase() === 'styled') scrollToIndexCordStyled[index] = {index, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
    // if((height !== 0) && view.toLowerCase() === 'commented') scrollToIndexCordCommented[index] = {index, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};

    // console.log(index + ' onLayoutMain2 run scrollToIndexCordMatches length: ' + scrollToIndexCordMatches.length);
    // if((height !== 0) && (index === -1)){
    // if((index === -1)){
    //   // doScroll(2000);
    //   alert(index + ' ON LAYOUT y: ' + y);
    // }

    // console.log(scrollToIndexCordMain2[1]);
    // if((height !== 0)) scrollToIndexCordMain2[index] = {index, start, end, x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
    // scrollToIndexCord ={x, y, width, height, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
  }

  // const onTextLayout = (e, ranges2, forView, caller) => {//caller can be onTextLayout or onLayout
  //   // console.log('onTextLayout for: ' + forView + ' caller: ' + caller);
  //   // console.log(e);
  //   // console.log(ranges2);

  //   if(caller.toLowerCase() === 'onlayout'){
  //     let result = [...ranges2, {start: -1, end: -1}].map((range, index)=>{
  //       onTextLayoutMain2(e, index, range.start, range.end, options, forView, options.view);
  //       return range;
  //     });
  //   }else{
  //     if(caller.toLowerCase() === 'ontextlayout'){
  //       const scrollLocation = e.nativeEvent.lines.find(line => line.text === "6. Hello\n",).y
  //     }
  //   }

  //   console.log(scrollToIndexCordSelected2);
  //   console.log(scrollToIndexCordMatches2);
  //   console.log(scrollToIndexCordStyled2);
  //   console.log(scrollToIndexCordCommented2);
  // }
  
  const onTextLayout = React.useCallback((e, ranges, forView, eName) => {
    // alert('onTextLayout for: ' + forView + ' eName: ' + eName);
    // console.log(e);
    // console.log(ranges2);

    let ranges2;
    // filter ranges
    if(initials.isContentPartial){
      if(!initials.useScrollView){
      // if(initials.sentenceToUse === 3 || initials.sentenceToUse === 4){
        if(forView.toLowerCase() === 'selected'){
          ranges2 = rangesSelected2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
        }else{
          if(forView.toLowerCase() === 'matches'){
            ranges2 = rangesMatched2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
          }else{
            if(forView.toLowerCase() === 'styled'){
              ranges2 = rangesStyled2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
            }else{
              if(forView.toLowerCase() === 'commented'){
                ranges2 = rangesCommented2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
              }
            }
          }
        }
      }else{
        ranges2 = ranges;
      }
    }else{
      if(!initials.useScrollView){
      // if(initials.sentenceToUse === 3 || initials.sentenceToUse === 4){
        if(forView.toLowerCase() === 'selected'){
          ranges2 = rangesSelected2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
        }else{
          if(forView.toLowerCase() === 'matches'){
            ranges2 = rangesMatched2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
          }else{
            if(forView.toLowerCase() === 'styled'){
              ranges2 = rangesStyled2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
            }else{
              if(forView.toLowerCase() === 'commented'){
                ranges2 = rangesCommented2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
              }
            }
          }
        }
      }else{
        ranges2 = ranges;
      }
    }

    if(forView.toLowerCase() === 'selected'){
      alert('in onTextLayout: for chapter: ' + options.chapter + ' ' + initials.content);
      // checkMeasurement({reason: 'options.view'});
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
    }

    // alert('onTextLayout has run............');

    if(eName.toLowerCase() === 'onlayout'){
      // let { x, y, width, height} = e.nativeEvent.layout;

      // let result = [...ranges2, {start: -1, end: -1}].map((range, index)=>{
      //   // if(index===0) if(e.nativeEvent.lines){alert('lines')}else{alert('no lines')};
      // if(y >= 0 && height > 0){
      //   if(forView.toLowerCase() === 'selected') scrollToIndexCordSelected2.push({index, start: range.start, end: range.end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      //   if(forView.toLowerCase() === 'matches') scrollToIndexCordMatches2.push({index, start: range.start, end: range.end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      //   if(forView.toLowerCase() === 'styled') scrollToIndexCordStyled2.push({index, start: range.start, end: range.end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      //   if(forView.toLowerCase() === 'commented') scrollToIndexCordCommented2.push({index, start: range.start, end: range.end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
      // }
      //   return range;
      // });
    }else{
      if(eName.toLowerCase() === 'ontextlayout'){
        // let { x, y, width, height} = e;

        // alert('onTextLayout run');
        // const scrollLocation = e.nativeEvent.lines.find(line => line.text === "6. Hello\n",).y
        let linePrev;
        let linePrev2;
        let lines = e.nativeEvent.lines.map((line, index)=>{
          // if(line.text) alert('lines.text: ' + line.text.toString());
          // if(line.y) alert('lines.y: ' + line.y);
          // if(index === 0 || index === 1) alert(line.text);
          let numberOfChars = 0;
          let lineText = line.text.toString();
          lineText = lineText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
            return '';
          });
          lineText = lineText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
            return ' ';
          });
          lineText = lineText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
            return '';
          });
          let words = lineText.split(' ').filter(v=>v.toString().trim() !== '');
          for(let i = 0; i < words.length; i++){
            if(words[i].toString().trim() !== ''){
              if(words.length === 1){
                numberOfChars = numberOfChars + words[i].toString().trim().length;
              }else{
                numberOfChars = numberOfChars + words[i].toString().trim().length;
                // numberOfChars = numberOfChars + words[i].length + 1;//to acount for the space inbetween words
              }
            }
          }
          
          // let start = index*numberOfChars;
          // let end =   start + numberOfChars;
          // let start2 = index*line.text.toString().length;
          // let end2 =   start2 + line.text.toString().length;
          // // let start2 = index*lineText.toString().length;
          // // let end2 =   start2 + lineText.toString().length;
          let start = 0; if(linePrev) start = linePrev;
          let end =   start + numberOfChars;
          // linePrev = {index, start, end};
          linePrev = end;
          let start2 = 0; if(linePrev2) start2 = linePrev2;
          let end2 =   start2 + line.text.toString().length;
          // linePrev2 = {index, start2, end2};
          linePrev2 = end2;
          // let start2 = 0; if(linePrev2) start2 = linePrev2.end2;
          // let end2 =   start2 + lineText.toString().length;
          // linePrev2 = {index, start2, end2};
          // linePrev2 = end2;
          let x = line.x;
          let y = line.y;
          let width = line.width;
          let height = line.height;
          // if(index < 10){
          //   // alert(start + ' - ' + end + ' - ' + lineText + ' | ' + start2 + ' - ' + end2 + ' - ' + line.text);
          //   alert(words.map(v=>v.toString()).join(', '));
          // }
          // line start and end in range (v.start >= ranges2.start && v.end <= ranges2.end)
          // line start in range (v.start >= ranges2.start && v.start <= ranges2.end)
          // line end in range (v.end >= ranges2.start && v.end <= ranges2.end)
          // line covers range (v.start <= ranges2.start && v.end >= ranges2.end)
          //find all ranges associated with the line
          
          // let rangesAssociated = ranges2.filter(v=>(start >= v.start && end <= v.end) || (start <= v.start && end >= v.end));//includes not the tags and spaces (range covers line or line covers range)
          // let rangesAssociated2 = ranges2.filter(v=>(start2 >= v.start && end2 <= v.end) || (start2 <= v.start && end2 >= v.end));//includes the tags and spaces (range covers line or line covers range)
          let rangesAssociated = ranges2.filter(v=>(start >= v.start && end <= v.end) || (start <= v.start && end >= v.end));//includes not the tags and spaces (range covers line or line covers range)
          let rangesAssociated1;
          let rangesAssociated2;
          if(initials.isContentPartial){
            rangesAssociated2 = ranges2.filter(v=>(start2 >= v.start && end2 <= v.end) || (start2 <= v.start && end2 >= v.end));//includes the tags and spaces (range covers line or line covers range)
            rangesAssociated1 = ranges2.filter(v=>(start2 <= v.start && end2 >= v.start));//not working
          }else{
            rangesAssociated2 = ranges2.filter(v=>(start2 >= v.start && end2 <= v.end) || (start2 <= v.start && end2 >= v.end));//includes the tags and spaces (range covers line or line covers range)
            rangesAssociated1 = ranges2.filter(v=>(start2 <= v.start && end2 >= v.start));//not working
          }
          
          
          line.index = index; line.rangesAssociated = rangesAssociated; line.start = start; line.end = end; line.words = words; line.numberOfChars = numberOfChars; line.rangesAssociated2 = rangesAssociated2; line.start2 = start2; line.end2 = end2;

          // if(y >= 0 && height > 0){
          // if(forView.toLowerCase() === 'selected') scrollToIndexCordSelected2.push({index, rangesAssociated, start, end, words, numberOfChars, rangesAssociated2, start2, end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          // if(forView.toLowerCase() === 'matches') scrollToIndexCordMatches2.push({index, rangesAssociated, start, end, words, numberOfChars, rangesAssociated2, start2, end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          // if(forView.toLowerCase() === 'styled') scrollToIndexCordStyled2.push({index, rangesAssociated, start, end, words, numberOfChars, rangesAssociated2, start2, end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          // if(forView.toLowerCase() === 'commented') scrollToIndexCordCommented2.push({index, rangesAssociated, start, end, words, numberOfChars, rangesAssociated2, start2, end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          // }

          // return {index, rangesAssociated, start, end, x, y, width, height, title: options.title, chapter: options.chapter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height};
          return line;
        });
        // let rangesAssociated = result.filter(v=>(v.start >= ranges2.start && v.end <= ranges2.end) && (v.start >= ranges2.start && v.start <= ranges2.end) && (v.end >= ranges2.start && v.end <= ranges2.end) && (v.start <= ranges2.start && v.end >= ranges2.end));

        // // pick one line more closer to the start of the range
        // let range;
        // let linesAssociated = filterBy(scrollToIndexCordSelected2, {}).filter(v=>v.rangesAssociated.findIndex(a=>a.start === range.start && a.end === range.end) !== -1);
        // let lineIndex = -1;
        // let line;
        // if(linesAssociated.length > 0){
        //   line = linesAssociated[0];
        //   for(let i = 1; i < linesAssociated.length; i++){
        //     if(Math.abs(linesAssociated[i].start - range.start) < Math.abs(line.start - range.start)) line = linesAssociated[i];
        //   }
        // }

        let indexCordSelected2 = [];
        let indexCordMatches2 = [];
        let indexCordStyled2 = [];
        let indexCordCommented2 = [];

        let result = lines.map((line, index)=>{
          let x = line.x;
          let y = line.y;
          let width = line.width;
          let height = line.height;

          if(y >= 0 && height > 0){
            if(forView.toLowerCase() === 'selected') scrollToIndexCordSelected2.push({index: line.index, rangesAssociated: line.rangesAssociated, start: line.start, end: line.end, words: line.words, numberOfChars: line.numberOfChars, rangesAssociated2: line.rangesAssociated2, start2: line.start2, end2: line.end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
            if(forView.toLowerCase() === 'matches') scrollToIndexCordMatches2.push({index: line.index, rangesAssociated: line.rangesAssociated, start: line.start, end: line.end, words: line.words, numberOfChars: line.numberOfChars, rangesAssociated2: line.rangesAssociated2, start2: line.start2, end2: line.end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
            if(forView.toLowerCase() === 'styled') scrollToIndexCordStyled2.push({index: line.index, rangesAssociated: line.rangesAssociated, start: line.start, end: line.end, words: line.words, numberOfChars: line.numberOfChars, rangesAssociated2: line.rangesAssociated2, start2: line.start2, end2: line.end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
            if(forView.toLowerCase() === 'commented') scrollToIndexCordCommented2.push({index: line.index, rangesAssociated: line.rangesAssociated, start: line.start, end: line.end, words: line.words, numberOfChars: line.numberOfChars, rangesAssociated2: line.rangesAssociated2, start2: line.start2, end2: line.end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          }

          // if(y >= 0 && height > 0){
          //   if(forView.toLowerCase() === 'selected') indexCordSelected2.push({index: line.index, rangesAssociated: line.rangesAssociated, start: line.start, end: line.end, words: line.words, numberOfChars: line.numberOfChars, rangesAssociated2: line.rangesAssociated2, start2: line.start2, end2: line.end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          //   if(forView.toLowerCase() === 'matches') indexCordMatches2.push({index: line.index, rangesAssociated: line.rangesAssociated, start: line.start, end: line.end, words: line.words, numberOfChars: line.numberOfChars, rangesAssociated2: line.rangesAssociated2, start2: line.start2, end2: line.end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          //   if(forView.toLowerCase() === 'styled') indexCordStyled2.push({index: line.index, rangesAssociated: line.rangesAssociated, start: line.start, end: line.end, words: line.words, numberOfChars: line.numberOfChars, rangesAssociated2: line.rangesAssociated2, start2: line.start2, end2: line.end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          //   if(forView.toLowerCase() === 'commented') indexCordCommented2.push({index: line.index, rangesAssociated: line.rangesAssociated, start: line.start, end: line.end, words: line.words, numberOfChars: line.numberOfChars, rangesAssociated2: line.rangesAssociated2, start2: line.start2, end2: line.end2, text: line.text, x, y, width, height, id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, customFontFamily, customFontSize, formatting1, windowWidth: Dimensions.get('window').width, windowHeight: Dimensions.get('window').height});
          // }
        })

        // // saving the final part
        // if(forView.toLowerCase() === 'selected'){
        //   if(indexCordSelected2.length > 1){
        //   if(scrollToIndexCordSelected2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length === 0){
        //     scrollToIndexCordSelected2 = [...scrollToIndexCordSelected2, {id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, indexCordSelected2}];
        //   }else{
        //     scrollToIndexCordSelected2 = [...scrollToIndexCordSelected2.filter(v=>!(v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter)), {id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, indexCordSelected2}];
        //   }
        //   }
        // }else{
        //   if(forView.toLowerCase() === 'matches'){
        //     if(indexCordMatches2.length > 1){
        //     if(scrollToIndexCordMatches2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length === 0){
        //       scrollToIndexCordMatches2 = [...scrollToIndexCordMatches2, {id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, indexCordMatches2}];
        //     }else{
        //       scrollToIndexCordMatches2 = [...scrollToIndexCordMatches2.filter(v=>!(v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter)), {id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, indexCordMatches2}];
        //     }
        //     }
        //   }else{
        //     if(forView.toLowerCase() === 'styled'){
        //       if(indexCordStyled2.length > 1){
        //       if(scrollToIndexCordStyled2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length === 0){
        //         scrollToIndexCordStyled2 = [...scrollToIndexCordStyled2, {id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, indexCordStyled2}];
        //       }else{
        //         scrollToIndexCordStyled2 = [...scrollToIndexCordStyled2.filter(v=>!(v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter)), {id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, indexCordStyled2}];
        //       }
        //       }
        //     }else{
        //       if(forView.toLowerCase() === 'commented'){
        //         if(indexCordCommented2.length > 1){
        //         if(scrollToIndexCordCommented2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length === 0){
        //           scrollToIndexCordCommented2 = [...scrollToIndexCordCommented2, {id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, indexCordCommented2}];
        //         }else{
        //           scrollToIndexCordCommented2 = [...scrollToIndexCordCommented2.filter(v=>!(v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter)), {id: item.id, category: item.category, title: options.title, chapter: options.chapter, dataCounter: initials.dataCounter, indexCordCommented2}];
        //         }
        //         }
        //       }
        //     }
        //   }
        // }
        
        if(!remote){
          let linesCombinedGlobal = '';
          // annotate ranges with line number matched
          let ranges3;
          if(initials.useScrollView){ranges3 = initials.scrollViewData;}else{ranges3 = initials.flatListData;};
          
          let arr = [];
          let arr2 = [];
          if(forView.toLowerCase() === 'selected'){
            let arrPartial = scrollToIndexCordSelected2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
            if(initials.isContentPartial){
              if(arrPartial && arrPartial.length > 0) arr2 = arrPartial;
            }else{
              arr2 = scrollToIndexCordSelected2;
            }
          }else{
            if(forView.toLowerCase() === 'matches'){
              let arrPartial = scrollToIndexCordMatches2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
              if(initials.isContentPartial){
                if(arrPartial && arrPartial.length > 0) arr2 = arrPartial;
              }else{
                arr2 = scrollToIndexCordMatches2;
              }
            }else{
              if(forView.toLowerCase() === 'styled'){
                let arrPartial = scrollToIndexCordStyled2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                if(initials.isContentPartial){
                  if(arrPartial && arrPartial.length > 0) arr2 = arrPartial;
                }else{
                  arr2 = scrollToIndexCordStyled2;
                }
              }else{
                if(forView.toLowerCase() === 'commented'){
                  let arrPartial = scrollToIndexCordCommented2.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
                  if(initials.isContentPartial){
                    if(arrPartial && arrPartial.length > 0) arr2 = arrPartial;
                  }else{
                    arr2 = scrollToIndexCordCommented2;
                  }
                }
              }
            }
          }
          for(let i = arr2.length -1; i >= 0; i--){
            let f = arr.findIndex(v=>v.index === arr2[i].index);
            if(f === -1){arr.push(arr2[i])};
          }
          arr = arr.sort(compareFnIndex);
          initials.arr = arr;
          // alert(arr.map(v=>v.index).join(', ') + ' $ ' + arr.map(v=>v.start2 + ' - ' + v.end2).join(', '));
          try{
          let kLine = 0;
          let kLineStart = 0;
          let kLineEnd = 0;
          let linesCombined = '';
          let linesCombinedWords = [];
          for(let i = 0; i < ranges3.length; i++){
            let rangeText = ranges3[i].sentence;
            rangeText = rangeText.toString().replace(/<c\d*>|<p\d*>/gm, (match, offset, string) => {
              return '';
            });
            rangeText = rangeText.toString().replace(/(([\.|,|;]+)\s)/gm, (match, offset, string) => {
              return ' ';
            });
            rangeText = rangeText.toString().replace(/(([\(|\)|\-|\\]+))/gm, (match, offset, string) => {
              return '';
            });
            let rangeWords = rangeText.split(' ').filter(v=>v.toString().trim() !== '');
            let rangeWordsJoin = rangeWords.join('').toString().toLowerCase();

            let found = false;
            linesCombined = '';
            linesCombinedWords = [];
            // forward search
            for(let j = kLineEnd; j < arr.length; j++){
              linesCombined = linesCombined + arr[j].words.join('');
              linesCombinedWords = [...linesCombinedWords, ...arr[j].words];
              if(linesCombined.toString().toLowerCase().includes(rangeWordsJoin)){
                kLineEnd = j;
                found = true;
                if(i < 7) linesCombinedGlobal = linesCombinedGlobal + (rangeWordsJoin + ' = ' + linesCombined) + '## ';
                break;
              }
            }
            if(found){
              // backward search
              let found2 = false;
              // kLineStart = kLineEnd;
              linesCombined = '';
              linesCombinedWords = [];
              for(let j = kLineEnd; j >= kLineStart; j--){
                linesCombined = arr[j].words.join('') + linesCombined;
                linesCombinedWords = [...arr[j].words, ...linesCombinedWords];
                if(linesCombined.toString().toLowerCase().includes(rangeWordsJoin)){
                  kLineStart = j;
                  ranges3[i].line = j;
                  ranges3[i].y = arr[j].y;
                  // let offset = linesCombined.toString().toLowerCase().search(rangeWordsJoin) + rangeWordsJoin.length;
                  // let offset = linesCombined.search(ranges3[i].sentence) + ranges3[i].sentence.length;
                  // arr[kLineEnd].text = arr[kLineEnd].text.slice(offset, );
                  found2 = true;
                  break;
                }
              }
              if(!found2){
                ranges3[i].line = -2;
                ranges3[i].y = 0;
              }
            }else{
              ranges3[i].line = -1;
              ranges3[i].y = 0;
            }

          }
          }catch(err){
            alert(err);
          }
          initials.ranges2 = ranges3;
          // alert(ranges3.map(v=>v.line + ' - ' + v.start + ' - ' + v.end + ' y: ' + v.y).join(', ') + ' $$$$$$$$$$ ' + arr.map(v=>v.index + ' - ' + v.start2 + ' - ' + v.end2 + ' y: ' + v.y).join(', ') + ' $$$$$$$$$$ arr.length: ' + arr.length + ' ????? ' + linesCombinedGlobal + ' options.from: ' + options.from + ' initials.onTextLayoutCounter: ' + initials.onTextLayoutCounter);
          
          if(initials.useScrollView){
            for(let i = 0; i < initials.scrollViewData.length; i++){
              let f = ranges3.filter(v=>v.start === initials.scrollViewData[i].start && v.end === initials.scrollViewData[i].end);
              if(f && f.length !== 0 && f[0].line){
                initials.scrollViewData[i].line = f[0].line; initials.scrollViewData[i].y = f[0].y;
                initials.scrollViewData[i].viewUsed = f[0].view;
              }else{
                initials.scrollViewData[i].line = -3; initials.scrollViewData[i].y = 0;
                initials.scrollViewData[i].viewUsed = f[0].view;
                // sObj.displayContentChange = sObj.displayContentChange + 1;
                // onTextLayout(e, initials.scrollViewData, 'Selected', 'onTextLayout');
                // onTextLayout(e, ranges, forView, eName);
              };
            }
          }else{//initials.flatListData
            for(let i = 0; i < initials.flatListData.length; i++){
              let f = ranges3.filter(v=>v.start === initials.flatListData[i].start && v.end === initials.flatListData[i].end);
              if(f && f.length !== 0 && f[0].line){
                initials.flatListData[i].line = f[0].line; initials.flatListData[i].y = f[0].y;
                initials.flatListData[i].viewUsed = f[0].view;
              }else{
                initials.flatListData[i].line = -3; initials.flatListData[i].y = 0;
                initials.flatListData[i].viewUsed = f[0].view;
                // sObj.displayContentChange = sObj.displayContentChange + 1;
                // onTextLayout(e, initials.scrollViewData, 'Selected', 'onTextLayout');
                // onTextLayout(e, ranges, forView, eName);
              };
            }
          };
          
        }

        // alert("onTextLayout scrollToIndexCordStyled2: " + scrollToIndexCordStyled2.length + ' StyledComponents ' + StyledComponents.length + ' ******* initials.selectionCounter ' + initials.selectionCounter + ' initials.onTextLayoutCounter: ' + initials.onTextLayoutCounter);
        // initials.selectionCounter = -1;
        initials.onTextLayoutCounter = initials.onTextLayoutCounter + 1;

        // alert('onTextLayout forView: ' + forView + ' options.view: ' + options.view + ' ' + options.chapter + ' initials.arr.length: ' + initials.arr.length);
        // determine position within current chapter selected
        if(options.view.toLowerCase() === 'matches'){
          if(options.from&&options.from.toLowerCase() === 'search') {
            let offset = parseInt(item.chapters.split(',')[options.chapter]);
            // console.log('yeeeeeyyyyyyyyyyyyyyyyy................................');
            // console.log(matchesGlobal);
            // console.log(obj);
            // console.log(rangesMatched2);
            if(matchesGlobal&&matchesGlobal.length>0&&obj.length>0&&rangesMatched2.length>0){
              let matchesIndex = matchesGlobal.findIndex(match=>match.start - offset === obj[0].start);
              if(matchesIndex === -1) matchesIndex = 0;
              // console.log('matchesIndex: ' + matchesIndex);
              let positionDiff = (position - matchesGlobal[matchesIndex].position) < 0?position:position - matchesGlobal[matchesIndex].position;
              // let positionDiff = position - (matchesGlobal[matchesIndex].position - matchesGlobal[options.chapter].position);
              // let objIndex = obj.findIndex(match=>match.start === matchesGlobal[matchesIndex].start - offset);
              // if(objIndex === -1) objIndex = 0;
              // console.log('positionDiff: ' + positionDiff);
              let actualIndex = rangesMatched2.findLastIndex((item)=>(item.start <= options.start - offset)); 
              // let actualIndex = rangesMatched2.findLastIndex((item)=>(item.start===options.start - offset || item.end===options.end - offset)); 
              position = actualIndex;//positionDiff
              options.position = actualIndex;//positionDiff
              scrollToIndex = position;
              // alert('yeeeeeyyyyyyyy..........2...' + ' options.start: ' + options.start + ' options.end: ' + options.end + ' options.position: ' + options.position);
              // doScroll(1000, {reason: '', from: ''});
              // if(scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0){
              if(initials.arr.length > 1){
                // alert('FOUND OOOOOOOO in onTextLayout');
                options.from = 'Display' + options.view + String(options.chapter) + String(initials.dataCounter) + String(initials.onTextLayoutCounter);
                // initials.selectionCounter = -1;
                // doScroll(1000, {reason: '', from: ''});
              }
              // doScroll(1000, {reason: '', from: ''});//recently added
              // options.position = rangesMatched2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
              // if(options.position === -1) options.position = 0;
              // doScroll(1000, {reason: '', from: ''});
              // sObj.displayContentChange = sObj.displayContentChange + 1;
              // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
            }

            // if(scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0){
            //   sObj.displayContentChange = sObj.displayContentChange + 1;
            //   selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
            //   doScroll(1000, {reason: '', from: ''});//recently added
            // }
          }else{//options.from.toLowerCase().slice(0,7)
            // if(scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0){
            if(initials.arr.length > 1){
              options.from = 'Display' + options.view + String(options.chapter) + String(initials.dataCounter) + String(initials.onTextLayoutCounter);
              // initials.selectionCounter = -1;
              // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
              // alert('onTextLayout options.from: ' + options.from);
            }
          }

          // try{//going to next chapter brings it back to the chapter it came with
          //   if(scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter).length > 0){
          //     sObj.displayContentChange = sObj.displayContentChange + 1;
          //     selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
          //   }
          // }catch(err){
          //   alert(err);
          // }

          // doScroll(1000, {reason: '', from: ''});

        }else{
          // alert('onTextLayout options.from: ' + options.from);
          if(options.from&&options.from.toLowerCase() === 'search') {
            if(initials.arr.length > 1){
            // options.previousView = 'Styled';//recently added
            options.from = 'Display' + options.view + String(options.chapter) + String(initials.dataCounter) + String(initials.onTextLayoutCounter);
            // initials.selectionCounter = -1;
            // doScroll(1000, {reason: '', from: ''});
            // sObj.displayContentChange = sObj.displayContentChange + 1;//causes the app to crash
            // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});//causes the app to crash
            }
            // // try{
            //   if(scrollToIndexCordStyled2.length > 0 && scrollToIndexCordStyled2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0){
            //     sObj.displayContentChange = sObj.displayContentChange + 1;
            //     selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
            //   }
            // // }catch(err){
            // //   alert(err);
            // // }
          }else{//options.from.toLowerCase().slice(0,7)
            if(initials.arr.length > 1){
            options.from = 'Display' + options.view + String(options.chapter) + String(initials.dataCounter) + String(initials.onTextLayoutCounter);
            // initials.selectionCounter = -1;
            // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
            // alert('onTextLayout options.from: ' + options.from);
            }
          }

          // try{//going to next chapter brings it back to the chapter it came with
          //   if(scrollToIndexCordStyled2.length > 0 && scrollToIndexCordStyled2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0){
          //     sObj.displayContentChange = sObj.displayContentChange + 1;
          //     selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
          //   }
          // }catch(err){
          //   alert(err);
          // }

          // doScroll(1000, {reason: '', from: ''});
        }
        // initials.onTextLayoutCounter = initials.onTextLayoutCounter + 1;
        // sObj.displayContentChange = sObj.displayContentChange + 1;
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'ontextlayout'});
        if(initials.arr.length > 1) doScroll(1000, {reason: 'ontextlayout', from: ''});
        // doScroll(1000, {reason: 'ontextlayout', from: ''});
      }
    }

    // console.log('Styled');
    // console.log(rangesStyled2);
    // console.log(scrollToIndexCordStyled2);

    // if(forView.toLowerCase()==='selected'){
    //   alert(scrollToIndexCordSelected2.map(v=>v.y).join(', '));
    // }else{
    //   if(forView.toLowerCase()==='matches'){
    //     alert(scrollToIndexCordMatches2.map(v=>v.y).join(', '));
    //   }else{
    //     if(forView.toLowerCase()==='styled'){
    //       alert(scrollToIndexCordStyled2.map(v=>v.y).join(', '));
    //     }else{
    //       if(forView.toLowerCase()==='commented'){
    //         alert(scrollToIndexCordCommented2.map(v=>v.y).join(', '));
    //       }
    //     }
    //   }
    // }
    
  }, []);

  const onScrollBeginDrag = (e) => {
    //FORCE THE DISPLAY CONTENT TO FLOW EVEN IF LAYOUT NOT MEASURED
    // if(!initials.isContentFlow){
    //   if(!initials.measured){
    //     alert('onScrollBeginDrag was not measured');
    //     initials.measured = true; //setMeasured(initials.measured);
    //     sObj.displayContentChange = sObj.displayContentChange + 1;//RE-RENDERS THE COMPONENT WITH THE UPDATED VARIABLES
    //     selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'onScrollBeginDrag'});//UPDATES THE UI TO REFLECT THE UPDATED VARIABLES
    //   }
    // }
  }

  const onScroll = (e) => {
    let { x, y } = e.nativeEvent.contentOffset;
    initials.ScrollViewCurrentOffset = y;
    // console.log(initials.ScrollViewCurrentOffset);
    // let { width, height } = e.nativeEvent.contentSize;
    // // const { width, height } = e.nativeEvent.layoutMeasurement;
    // let { left, top, bottom, right } = e.nativeEvent.contentInset;
    // // console.log(x, y, width, height, left, top);
    // // alert('x: '+x+', y: '+y+', width: '+width+', height: '+height+', left: '+left+', top: '+top+'onScroll');
  }

  const handleSetCurrentView = (e) => {//arg {params}
    let v = initials.displayViews[(initials.displayViews.findIndex(displayview => displayview.toLowerCase() === options.view.toLowerCase()) + 1) % initials.displayViews.length];
    
    if(v.toLowerCase() === 'selected'){
      // if(!formatting1){
      //   v = 'Matches';
      // }else{
      //   // scrollToIndexCordSelected2 = [];//recently added
      // }
      v = 'Styled';//recently added
    };

    if(v.toLowerCase() === 'matches'){
      if(!(obj&&obj.length>0)){
        v = 'Styled';
        // scrollToIndexCordStyled2 = [];//recently added
      }else{
        // scrollToIndexCordMatches2 = [];//recently added
      }
    };

    if(v.toLowerCase() === 'commented'){
      // scrollToIndexCordCommented2 = [];//recently added
    };

    // (options.chapter !== -1)?
    //   ((options.paragraph !== -1)?
    //     (options.chapterParagraph !== -1 && options.chapterParagraph <= options.chapterParagraphs.length?
    //       displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: item.paragraphs.split(",").findIndex(paragraph => parseInt(paragraph) === parseInt(options.chapterParagraphs[options.chapterParagraph+1])), chapterParagraph: options.chapterParagraph+1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2')
    //     :
    //       displayUri(item, items, {title: options.title, chapter: options.chapter+1, paragraph: -1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2'))
    //   :
    //     (options.chapter < item.chapters.split(",").length-1?
    //       displayUri(item, items, {title: options.title, chapter: options.chapter+1, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2')
    //     :
    //       null))
    // :
    //   options.chapter < item.chapters.split(",").length-1?
    //     options.chapter = options.chapter + 1
    //   :
    //     null

    
    
    options.position = 0;
    options.view = v;
    setCurrentView(v);

    // handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick(e, 'stop', '', initials.content);
    // displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: v, start: options.start, end: options.end, from: options.from}, options.mainposition, 0, 'Display2');

    // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSetCurrentView'});
  }

  const handleSetCurrentChapter = (arg) => {
    // handleSetCurrentChapter({direction: 1, chapter: options.chapter, startIndex: null, endIndex: null, start: null, end: null, viewTo: ''});
    if(arg.direction === 0){
      let c = arg.chapter;
      options.chapter = c;
      setCurrentChapter(c);
    }else{
      if(arg.direction === 1){
        let c = arg.chapter + 1;
        options.chapter = c;
        setCurrentChapter(c);
      }else{
        let c = arg.chapter - 1;
        options.chapter = c;
        setCurrentChapter(c);
      }
    }
  }

  const handleSetCurrentPosition = (arg) => {
    // handleSetCurrentPosition({direction: 0, position: options.position, startIndex: null, endIndex: null, start: null, end: null, viewTo: ''});
    if(arg.direction === 0){
      let p = arg.position;
      options.position = p;
      setCurrentPosition(p);
    }else{
      if(arg.direction === 1){
        let p = arg.position + 1;
        options.position = p;
        setCurrentPosition(p);
      }else{
        let p = arg.position - 1;
        options.position = p;
        setCurrentPosition(p);
      }
    }
  }

  const RunViewComponentsAsync = async (ranges2, forView) => {
    // console.log('RunSelected');
    // console.log(rangesSelected2);
    return new Promise((resolve, reject) => {
      if(ranges2.length > 0){
        let arr;
        if(options.view.toLowerCase() === 'selected'){
          if(initials.isContentFlow){
            arr = scrollToIndexCordSelected2;
          }else{
            arr = scrollToIndexCordSelected;
          }
        }else{
          if(options.view.toLowerCase() === 'matches'){
            if(initials.isContentFlow){
              arr = scrollToIndexCordMatches2;
            }else{
              arr = scrollToIndexCordMatches;
            }
          }else{
            if(options.view.toLowerCase() === 'styled'){
              if(initials.isContentFlow){
                arr = scrollToIndexCordStyled2;
              }else{
                arr = scrollToIndexCordStyled;
              }
            }else{
              if(options.view.toLowerCase() === 'commented'){
                if(initials.isContentFlow){
                  arr = scrollToIndexCordCommented2;
                }else{
                  arr = scrollToIndexCordCommented;
                }
              }
            }
          }
        }

        let result = [...ranges2, {start: -1, end: -1, sentence: '', sentence2: '', sentence3: '', sentence4: ''}].map((range, index)=>{
          keyText = options.view + options.chapter + index;
          // let sentence = initials.content.toString().slice(range.start,range.end);
          let sentence = range.sentence2;
          // let words = matchAllResult('', /(\s)/gm, 'exact', '', sentence.toString(), null, null, null, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern ); //match word ending with space
          // let words2 = words.map((word, index)=><Text key={index} onPress={range.onPress?range.onPress:null} >{sentence.toString().slice(word.start, word.end)}</Text>);
          let words = sentence.split(' ');
          let words2;
          // let words2 = sentence;
          // console.log(item.onPress);
          let Res;
          if(range.type === 'tag'){
            words.map((word, index2)=><Text key={index2} style={{...range.style, color: colors.secondary[13], fontSize: 4}} onPress={range.onPress?range.onPress:null} >{ (index2 < words.length - 1)?word + ' ':word }</Text>);
            Res = initials.isContentFlow?(index<ranges2.length?<Text style={{flex: 1, flexDirection: 'row'}} key={keyText+'text'}><Text key={keyText+'text'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{words2}</Text><ImageBackground style={{marginRight: 15}}><Text style={{...range.style, fontSize: 34}}>{initials.isStyledTags?sentence:sentence.slice(2,sentence.length-1)}</Text></ImageBackground></Text>:<Text key={keyText+'last'}></Text>):(index<ranges2.length?((arr.length > 0 && arr.filter(v=>v.y !== 0 && v.chapter === options.chapter).length > 0)?<View key={keyText+'view'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>:<View key={keyText+'view'} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>):<Text key={keyText+'last'}></Text>)//correct one
          }else{
            words.map((word, index2)=><Text key={index2} style={range.style} onPress={range.onPress?range.onPress:null} >{ (index2 < words.length - 1)?word + ' ':word }</Text>);
            Res = initials.isContentFlow?(index<ranges2.length?<Text key={keyText+'text'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{words2}</Text>:<Text key={keyText+'last'}></Text>):(index<ranges2.length?((arr.length > 0 && arr.filter(v=>v.y !== 0 && v.chapter === options.chapter).length > 0)?<View key={keyText+'view'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>:<View key={keyText+'view'} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>):<Text key={keyText+'last'}></Text>)//correct one
            // Res = initials.isContentFlow?(index<ranges2.length?<Text key={keyText+'text'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{words2}</Text>:<Text key={keyText+'last'}></Text>):(index<ranges2.length?<View key={keyText+'view'} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>:<Text key={keyText+'last'}></Text>)//correct one
          }
          
          // console.log(Res);
          return Res
        });
        // console.log('RunSelected');
        // console.log(result);

        // initials.measured = true;
        resolve(result);
      }else{
        reject('Empty ' + forView + ' on RunViewComponents');
      };
    })
  }

  const RunViewComponents = (ranges, forView) => {
    // let d = 'displa ' + String(2);
    // console.log(d.toLowerCase().slice(0,7));
    // console.log('RunSelected');
    // console.log(rangesSelected2);
    if(forView.toLowerCase() === 'selected'){
      // alert('in RunViewComponents: ' + initials.content);
      // checkMeasurement({reason: 'options.view'});
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: ''});
    }

    // if(forView.toLowerCase() === 'matches'){
    //   if(options.from&&options.from.toLowerCase() === 'search') {
    //     initials.loading = true;
    //     // setLoading(true);
    //   }
    // }

    if(initials.selectText.reason.toLowerCase() === '' || initials.selectText.reason.toLowerCase() === 'fresh' || initials.selectText.reason.toLowerCase() === 'customfontfamily' || initials.selectText.reason.toLowerCase() === 'customfontsize' || initials.selectText.reason.toLowerCase() === 'initials.selectioncounter' || initials.selectText.reason.toLowerCase() === 'save' || initials.selectText.reason.toLowerCase() === 'remove' || initials.selectText.reason.toLowerCase() === 'handlesettings' || initials.selectText.reason.toLowerCase() === 'checkmeasurement' || initials.selectText.reason.toLowerCase() === ('force ' + initials.selectText.reason.toLowerCase()) || initials.selectText.reason.toLowerCase() === 'force'){
      // alert('RunViewComponents yooooo........ reason: ' + initials.selectText.reason + ' forView: ' + forView);
      let ranges2;
      // filter ranges
      if(initials.isContentPartial){
        if(!initials.useScrollView){
        // if(initials.sentenceToUse === 3 || initials.sentenceToUse === 4){
          if(options.view.toLowerCase() === 'selected'){
            ranges2 = rangesSelected2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
          }else{
            if(options.view.toLowerCase() === 'matches'){
              ranges2 = rangesMatched2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
            }else{
              if(options.view.toLowerCase() === 'styled'){
                ranges2 = rangesStyled2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
              }else{
                if(options.view.toLowerCase() === 'commented'){
                  ranges2 = rangesCommented2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
                }
              }
            }
          }
        }else{
          ranges2 = ranges;
        }
      }else{
        if(!initials.useScrollView){
        // if(initials.sentenceToUse === 3 || initials.sentenceToUse === 4){
          if(options.view.toLowerCase() === 'selected'){
            ranges2 = rangesSelected2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
          }else{
            if(options.view.toLowerCase() === 'matches'){
              ranges2 = rangesMatched2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
            }else{
              if(options.view.toLowerCase() === 'styled'){
                ranges2 = rangesStyled2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
              }else{
                if(options.view.toLowerCase() === 'commented'){
                  ranges2 = rangesCommented2.filter(v=>v.start >= ranges.start4 && v.start < ranges.end4);
                }
              }
            }
          }
        }else{
          ranges2 = ranges;
        }
      }

      let arr;
      if(options.view.toLowerCase() === 'selected'){
        if(initials.isContentFlow){
          arr = scrollToIndexCordSelected2;
        }else{
          arr = scrollToIndexCordSelected;
        }
      }else{
        if(options.view.toLowerCase() === 'matches'){
          if(initials.isContentFlow){
            arr = scrollToIndexCordMatches2;
          }else{
            arr = scrollToIndexCordMatches;
          }
        }else{
          if(options.view.toLowerCase() === 'styled'){
            if(initials.isContentFlow){
              arr = scrollToIndexCordStyled2;
            }else{
              arr = scrollToIndexCordStyled;
            }
          }else{
            if(options.view.toLowerCase() === 'commented'){
              if(initials.isContentFlow){
                arr = scrollToIndexCordCommented2;
              }else{
                arr = scrollToIndexCordCommented;
              }
            }
          }
        }
      }

      if(ranges2.length > 0){
        let result = [...ranges2].map((range, index)=>{
        // let result = [...ranges2.filter(v=>v.type!=='nongap'), {start: -1, end: -1, sentence: '', sentence2: ''}].map((range, index)=>{
          keyText = options.view + options.chapter + index;
          // let sentence = initials.content.toString().slice(range.start,range.end);
          let sentence = range.sentence;
          // if(index < 1) alert(sentence);
          let sentenceBeginChar = sentence.slice(0, 1);
          let sentenceEndChar = sentence.slice(sentence.length-1, sentence.length);
          // sentence = sentence.trim();
          // console.log(sentenceBeginChar + ':' + sentenceEndChar);
          // if(index < 8){
            // console.log(sentence);
          //   console.log('----------------------------------------------');
          // }
          // let words = matchAllResult('', /(\s)/gm, 'exact', '', sentence.toString(), null, null, null, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern ); //match word ending with space
          // let words2 = words.map((word, index)=><Text key={index} onPress={range.onPress?range.onPress:null} >{sentence.toString().slice(word.start, word.end)}</Text>);
          let words = sentence.split(' ');
          let words2;
          // let words2 = sentence;
          // console.log(index + '------------------------------------------');
          // console.log(sentence);
          // for(let k = 0; k < words.length; k++){
          //   console.log(words[k] + ':' + words[k].length);
          // }
          // console.log(item.onPress);
          // initials.measured = false;
          let Res;
          if(range.type === 'tag'){
            // words2 = words.map((word, index2)=><Text key={index2} style={{...range.style, color: colors.secondary[13], fontSize: 4}} onPress={range.onPress?range.onPress:null} >{ (index2 < words.length - 1)?word + ' ':word }</Text>);
            // tagP = matchAllResult('', /<p\d+>/gm, 'exact', '', details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
            let tag = sentence;
            // tag = tag.split('\n').join('');
            let open = matchAllResult('', /</gm, 'exact', '', tag, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );
            let close = matchAllResult('', />/gm, 'exact', '', tag, item.id, item.title, item, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: false} );
            let part1 = tag.slice(open[0].start, open[0].start+2);//tag.slice(0, 2);
            tag = sentence;
            // tag = tag.split('\n').join('');
            let part2 = tag.slice(open[0].start+2, tag.length-1);//tag.slice(2, tag.length-1);
            tag = sentence;
            // tag = tag.split('\n').join('');
            let part3 = tag.slice(tag.length-1, tag.length);//tag.slice(tag.length-1, tag.length);
            // console.log('---------------');
            // console.log(part1 + ' : ' + part2 + ' : ' + part3);
            // console.log('-----------------------------------------------');
            // range.style.fontSize = 48;
            // if(part2 < 4){
            // words2 = <Text><Text style={{...range.style, fontSize: 48}} onPress={range.onPress?range.onPress:null} >{ part1 }</Text><Text style={{...range.style, fontSize: 48}} onPress={range.onPress?range.onPress:null} >{ part2 }</Text><Text style={{...range.style, fontSize: 48}} onPress={range.onPress?range.onPress:null} >{ part3 }</Text></Text>;
            // }
            words2 = <Text><Text style={{...range.style, color: colors.secondary[13], fontSize: 24}} onPress={range.onPress?range.onPress:null} >{ part1 }</Text><Text style={{...range.style, color: colors.secondary[1], fontSize: 24, borderWidth: 1, borderColor: range.style.color, borderRadius: 50, paddingHorizontal: 8}} onPress={range.onPress?range.onPress:null} >{ part2 }</Text><Text style={{...range.style, color: colors.secondary[13], fontSize: 24}} onPress={range.onPress?range.onPress:null} >{ part3 }</Text></Text>;
            Res = initials.isContentFlow?(index<ranges2.length?<Text style={{flex: 1, flexDirection: 'row'}} key={keyText+'text'}><Text key={keyText+'text'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{words2}</Text></Text>:null):(index<ranges2.length?((arr.length > 0 && arr.filter(v=>v.y !== 0 && v.chapter === options.chapter).length > 0)?<View key={keyText+'view'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>:<View key={keyText+'view'} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>):null)//correct one
          }else{
            // words2 = words.map((word, index2)=><Text key={index2} style={range.style} onPress={range.onPress?range.onPress:null} >{ (index2 < words.length - 1)?(index2 === 0 && sentenceBeginChar===' '?' ' + word + ' ':word + ' '):(sentenceEndChar === ' '?word + ' ':word) }</Text>);
            words2 = words.map((word, index2)=><Text key={index2} style={range.style} onPress={range.onPress?range.onPress:null} >{ (index2 < words.length - 1)?word + ' ':word }</Text>);
            Res = initials.isContentFlow?(index<ranges2.length?<Text key={keyText+'text'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{words2}</Text>:null):(index<ranges2.length?((arr.length > 0 && arr.filter(v=>v.y !== 0 && v.chapter === options.chapter).length > 0)?<View key={keyText+'view'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>:<View key={keyText+'view'} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>):null)//correct one
            // Res = initials.isContentFlow?(index<ranges2.length?<Text key={keyText+'text'} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{words2}</Text>:<Text key={keyText+'last'}></Text>):(index<ranges2.length?<View key={keyText+'view'} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{initials.isContentFlow?null:<Text key={keyText} style={range.style} onPress={range.onPress?range.onPress:null} >{words2}</Text>}</View>:<Text key={keyText+'last'}></Text>)//correct one
          }
          // console.log(range);
          // console.log(Res);
          return Res
        });
        // console.log('RunSelected');
        // console.log(result);

        // //selected
        // selection = {};
        // let offset = parseInt(item.chapters.split(',')[options.chapter]);
        // if(options.view.toLowerCase() === 'selected'){
        //   selected = [];
        //   for(let k = 0; k < ranges2.length; k++){
        //     selected.push({start: ranges2[k].start + offset, end: ranges2[k].end + offset, isGap: null, selected: false});
        //   }
        // }else{
        //   if(options.view.toLowerCase() === 'matches'){
        //     selected = [];
        //     for(let k = 0; k < ranges2.length; k++){
        //       selected.push({start: ranges2[k].start + offset, end: ranges2[k].end + offset, isGap: null, selected: false});
        //     }
        //   }else{
        //     if(options.view.toLowerCase() === 'styled'){
        //       selected = [];
        //       for(let k = 0; k < ranges2.length; k++){
        //         selected.push({start: ranges2[k].start + offset, end: ranges2[k].end + offset, isGap: null, selected: false});
        //       }
        //     }else{
        //       if(options.view.toLowerCase() === 'commented'){
        //         selected = [];
        //         for(let k = 0; k < ranges2.length; k++){
        //           selected.push({start: ranges2[k].start + offset, end: ranges2[k].end + offset, isGap: null, selected: false});
        //         }
        //       }
        //     }
        //   }
        // }
        // // handleSetGlobal({selected: selected});
        
        // initials.measured = true;

        // save result
        if(initials.RunViewComponents.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length === 0){
          initials.RunViewComponents = [...initials.RunViewComponents, {id: item.id, category: item.category, chapter: options.chapter, dataCounter: initials.dataCounter, result}];
        }else{
          initials.RunViewComponents = [...initials.RunViewComponents.filter(v=>!(v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter)), {id: item.id, category: item.category, chapter: options.chapter, dataCounter: initials.dataCounter, result}];
        }
        // initials.RunViewComponents = {id: item.id, category: item.category, chapter: options.chapter, dataCounter: initials.dataCounter, result};
        
        // initials.selectText.reason = '';
        return result;
      }else{
        // selection = {};
        // selected = [];
        // initials.selectText.reason = '';
        return [];
      };
    }else{
      // alert('RunViewComponents yeeeeeeeeee reason: ' + initials.selectText.reason + ' forView: ' + forView);
      let viewComponents = [];
      let r = initials.RunViewComponents.filter(v=>v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter);
      if(r && r.length > 0){
        if(initials.selectText.reason.toLowerCase() === 'initials.loading'){
          viewComponents = r[0].result;
          // initials.selectText.reason = '';
        }else{
          let temp = initials.selectText.reason;
          // initials.selectText.reason = 'force ' + initials.selectText.reason;
          initials.selectText.reason = 'force';
          viewComponents = RunViewComponents(ranges, forView);
          initials.selectText.reason = temp;
        }
      }else{
        let temp = initials.selectText.reason;
        // initials.selectText.reason = 'force ' + initials.selectText.reason;
        initials.selectText.reason = 'force';
        viewComponents = RunViewComponents(ranges, forView);
        initials.selectText.reason = temp;
      };

      return viewComponents;
    }
  }

  const RunViewComponentsHOC = (ranges2, forView) => {
    // console.log('RunSelected');
    // console.log(rangesSelected2);
    if(ranges2.length > 0){
      let result = [...ranges2, {start: -1, end: -1, sentence: '', sentence2: '', sentence3: '', sentence4: ''}].map((range, index)=>{
        keyText = options.view + options.chapter + index;
        // let sentence = initials.content.toString().slice(range.start,range.end);
        let sentence = range.sentence2;
        // let words = matchAllResult('', /(\s)/gm, 'exact', '', sentence.toString(), null, null, null, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern ); //match word ending with space
        // let words2 = words.map((word, index)=><Text key={index} onPress={range.onPress?range.onPress:null} >{sentence.toString().slice(word.start, word.end)}</Text>);
        let words = sentence.split(' ');
        let words2;
        // let words2 = sentence;
        // console.log(index + '------------------------------------------');
        // console.log(sentence);
        // console.log(words);
        // console.log(item.onPress);
        let Res;
        if(range.type === 'tag'){
          words.map((word, index2)=><Text key={index2} style={{...range.style, color: colors.secondary[13], fontSize: 4}} onPress={range.onPress?range.onPress:null} >{ (index2 < words.length - 1)?word + ' ':word }</Text>);
          Res = index<ranges2.length?<TextHOC2 key={keyText} key2={keyText} ref2={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}><Text key={keyText} style={{flex: 1, ...range.style}} onPress={range.onPress?range.onPress:null} >{words2}</Text><ImageBackground style={{marginRight: 15}}><Text style={{...range.style, fontSize: 34}}>{initials.isStyledTags?sentence:sentence.slice(2,sentence.length-1)}</Text></ImageBackground></TextHOC2>:<Text key={keyText+'last'} onLayout={(e)=>onLayoutMain2(e, -1, -1, -1, options, 'Last', options.view)}></Text>//correct one
        }else{
          words.map((word, index2)=><Text key={index2} style={range.style} onPress={range.onPress?range.onPress:null} >{ (index2 < words.length - 1)?word + ' ':word }</Text>);
          // Res = index<ranges2.length?<Text key={keyText} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} style={range.style} onPress={range.onPress?range.onPress:null} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, onLongPress: range.onLongPress})} >{initials.content.toString().slice(range.start,range.end)}</Text>:<Text key={keyText+'last'} onLayout={(e)=>onLayoutMain2(e, -1, -1, -1, options, 'Last', options.view)}></Text>
          // Res = index<ranges2.length?<TouchableOpacity key={keyText} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}><Text key={keyText} style={{flex: 1, ...range.style}} onPress={range.onPress?range.onPress:null} >{words2}</Text></TouchableOpacity>:<Text key={keyText+'last'} onLayout={(e)=>onLayoutMain2(e, -1, -1, -1, options, 'Last', options.view)}></Text>//correct one but has display issues
          Res = index<ranges2.length?<TextHOC2 key={keyText} key2={keyText} ref2={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}><Text key={keyText} style={{flex: 1, ...range.style}} onPress={range.onPress?range.onPress:null} >{words2}</Text></TextHOC2>:<Text key={keyText+'last'} onLayout={(e)=>onLayoutMain2(e, -1, -1, -1, options, 'Last', options.view)}></Text>//correct one
          // Res = index<ranges2.length?<TouchableOpacity key={keyText} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{words2}</TouchableOpacity>:<Text key={keyText+'last'} onLayout={(e)=>onLayoutMain2(e, -1, -1, -1, options, 'Last', options.view)}></Text>//without text around text
          // Res = index<ranges2.length?<Text key={keyText} ref={(e)=>{ return addRef(e, index, range.start, range.end, options, forView, options.view)}} onLayout={(e)=>onLayoutMain2(e, index, range.start, range.end, options, forView, options.view)} onLongPress={range.onLongPress?range.onLongPress:(e)=>handleTouchIndex(e, {index, start: range.start, end: range.end, comment: range.comment?range.comment:null})}>{words2}</Text>:<Text key={keyText+'last'} onLayout={(e)=>onLayoutMain2(e, -1, -1, -1, options, 'Last', options.view)}></Text>//without text around text and touchableopacity replaced with text
        }
        // console.log(Res);
        return Res
      });
      // console.log('RunSelected');
      // console.log(result);
      // console.log(refCommented);
      // console.log(scrollToIndexCordCommented);
      
      return result;
    }else{
      return [];
    };
  }

  const handleStop = (arg) => {
    if(arg.type.toLowerCase() === 'stop'){
      if(arg.what.toLowerCase() === 'ontextlayout'){
        if(initials.selectionCounter < 1){initials.selectionCounter = 1;}else{initials.selectionCounter = initials.selectionCounter + 1;};
      }
    }
  }

  const handleDataCounter = (arg) => {
    if(initials.isContentPartial){
      if(arg.direction === 0){
        if(arg.dataCounter){
          let paragraphsBelowCurrentChapter;
          let dataCounter = 0;
          if(arg.viewTo.toLowerCase() !== 'matches'){
            paragraphsBelowCurrentChapter = item.paragraphs.split(',').filter(v=>parseInt(v) < parseInt(item.chapters.split(',')[options.chapter]));
            dataCounter = arg.dataCounter - (paragraphsBelowCurrentChapter.length - 1) - 1;
          }else{
            // obj && obj.length > 0?obj.filter(v=>parseInt(v.end) < parseInt(item.chapters.split(',')[options.chapter])):
            dataCounter = arg.dataCounter;
          }

          if(dataCounter === initials.dataCounter){
            initials.dataCounterSame = initials.dataCounterSame + 1;
            if(dataCounter < 1){initials.dataCounter = 1}else{initials.dataCounter = dataCounter};
          }else{
            if(dataCounter < 1){initials.dataCounter = 1}else{initials.dataCounter = dataCounter};
          }
          if(!initials.useScrollView){
            // initials.flatListData = [...flatListData, rangesData[initials.dataCounter]];
            // setFlatListData([...flatListData, rangesData[initials.dataCounter]]);
            if(initials.isContentPartialIncrement){
              initials.flatListData = [...rangesData.filter(v=>v.index <= initials.dataCounter)];          
              setFlatListData([...rangesData.filter(v=>v.index <= initials.dataCounter)]);
            }else{
              initials.flatListData = [...rangesData.filter(v=>v.index === initials.dataCounter)];          
              setFlatListData([...rangesData.filter(v=>v.index === initials.dataCounter)]);
            }
          }else{
            // let partial = rangesData.filter(v=>v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
            // initials.scrollViewData = [...scrollViewData, ...partial];
            // setScrollViewData([...scrollViewData, ...partial]);
            let partial;
            if(initials.isContentPartialIncrement){
              partial = rangesData.filter(v=>v.start >= rangesDataPartial[0].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
            }else{
              partial = rangesData.filter(v=>v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
            }
            initials.scrollViewData = [...partial];
            setScrollViewData([...partial]);
          }
          initializeSelected({});
          selected = [];
          if(!initials.isContentPartialIncrement) selection = {};
          
        }else{
          // options.position = 0;
          // if(arg.direction === 1){initials.dataCounter = initials.dataCounter + 1;}else{initials.dataCounter = initials.dataCounter - 1;};
          // sObj.displayContentChange = sObj.displayContentChange + 1;
          // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleDataCounter'});
        }
        sObj.displayContentChange = sObj.displayContentChange + 1;
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleDataCounter'});
        doScroll(1000, {reason: 'handleDataCounter', from: ''});
      }else{
        if((arg.direction === 1 && initials.dataCounter < rangesDataPartial.length - 1) || (arg.direction === -1 && initials.dataCounter > 1)){
          // options.position = 0;
          if(arg.direction === 1){initials.dataCounter = initials.dataCounter + 1;}else{initials.dataCounter = initials.dataCounter - 1;};
          if(!initials.useScrollView){
            // console.log(initials.dataCounter + ' : ' + arg.distanceFromEnd);//{distanceFromEnd: 0}
            // alert(initials.dataCounter + ' : ' + arg.distanceFromEnd);//{distanceFromEnd: 0}
            if(initials.isContentPartialIncrement){
              initials.flatListData = [...flatListData, rangesData[initials.dataCounter]];
              setFlatListData([...flatListData, rangesData[initials.dataCounter]]);
            }else{
              initials.flatListData = [rangesData[initials.dataCounter]];
              setFlatListData([rangesData[initials.dataCounter]]);
            }
          }else{
            // console.log(initials.dataCounter + ' : ');
            // alert(initials.dataCounter + ' : ');
            let partial = rangesData.filter(v=>v.start >= rangesDataPartial[initials.dataCounter].start4 && v.start < rangesDataPartial[initials.dataCounter].end4);
            if(initials.isContentPartialIncrement){
              initials.scrollViewData = [...scrollViewData, ...partial];
              setScrollViewData([...scrollViewData, ...partial]);
            }else{
              initials.scrollViewData = [...partial];
              setScrollViewData([...partial]);
            }
          }
          initializeSelected({});
          selected = [];
          if(!initials.isContentPartialIncrement) selection = {};

          // if(selection && Object.keys(selection).length !== 0){
          //   if(selection.chapter !== options.chapter) initializeSelected({});
          // }else{
          //   initializeSelected({});
          // }

        }else{
          // options.position = 0;
          // if(arg.direction === 1){initials.dataCounter = initials.dataCounter + 1;}else{initials.dataCounter = initials.dataCounter - 1;};
          // sObj.displayContentChange = sObj.displayContentChange + 1;
          // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleDataCounter'});
        }
        sObj.displayContentChange = sObj.displayContentChange + 1;
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleDataCounter'});
        doScroll(1000, {reason: 'handleDataCounter', from: ''});
      }
    }
  }


  const remainingCode = (others) => {
    // let counter = 0;
    // let content;
    // let styledSelections;
    // let commentedSelections;
    // let textToSpeech;
    // let highlighters;
    // let availableVoices;
    // console.log('Display2 useEffect run');

    if(others.reason === ''){
      if(initials.fresh.counter === 5){
        // content = {
        //   "episode": "1",
        //   "name": "Book 1",
        //   "title": "Bars of Interpretations.",
        //   "details": "The root of modern evangelism and televangelists. It is the root of all religions: Protestantism and Catholicism. It has become the root of Sodom and Gomorrah. It will be the root of a one world church and a one world government and most assuredly the root of the mark of the beast-666, Revelation 13:13-18. This will finally bring the destruction of Rome and the rest of the world.",
        //   "date": "3/16/2023",
        //   "place": "Ghana",
        //   "duration": "48",
        //   "id": 1
        // }
        // alert(initials.fresh.counter);
        // console.log('useEffect scrollToIndexCordMatches length: ' + scrollToIndexCordMatches.length);
        handleSetGlobal({ content: initials.fresh.content, styledSelections: [...initials.fresh.styledSelections], commentedSelections: [...initials.fresh.commentedSelections], textToSpeech: [...initials.fresh.textToSpeech], highlighters: [...initials.fresh.highlighters], availableVoices: [...initials.fresh.availableVoices] });
        // setValues({ content: initials.fresh.content, styledSelections: initials.fresh.styledSelections, commentedSelections: initials.fresh.commentedSelections, textToSpeech: initials.fresh.textToSpeech, highlighters: initials.fresh.highlighters });

        // selection = {};
        // selected = [];

        // if(criteria && sObj.title){
        // if(criteria){
        //   // alert('remainingcode'+content);
        //   // console.log(content);
        //   // selectText(fresh.content, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'fresh'});
        //   selectText(fresh.content, sObj, fresh.styledSelections, fresh.commentedSelections, {reason: 'fresh'});
        //   // displayContentChange = sObj.displayContentChange;
        //   // alert('displayContentChange'+displayContentChange);
        // }else{
        //   // handleSetGlobal({header: '', subHeader: ''});
          
        //   // selectText(fresh.content, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'fresh'});
        //   selectText(fresh.content, sObj, fresh.styledSelections, fresh.commentedSelections, {reason: 'fresh'});
        //   // displayContentChange = sObj.displayContentChange;
        // };

        // setCharacterCheck(false);
        initials.fresh.counter = 0;
        initials.refreshCount = 0;
        // initials.isBack = true;//means on Display
        // checkMeasurement({reason: 'characterCheck', trig: 'useEffectIf'});
        // if(isContentFlow){checkMeasurement({reason: 'useEffectIf'})}else{initials.measured = false; initials.measuredLine = false;};
        // checkMeasurement({reason: 'useEffectIf'});
        // checkMeasurement({reason: 'measuredChar'});
        // sObj.displayContentChange = sObj.displayContentChange + 1;//means on Display
        selectText(initials.fresh.content, sObj, initials.fresh.styledSelections, initials.fresh.commentedSelections, {reason: 'fresh'});
        // doScroll(1000, {reason: '', from: ''});
        // alert('* styledSelectionsGlobal from remainingCode: ');
        // alert(remote?styledSelectionsGlobal.map(v=>v.highlighter.backgroundColor).join(', ').toString():styledSelectionsGlobal.map(v=>v.highlighter).join(', ').toString());
      }
    }else{
      handleSetGlobal({ content: initials.fresh.content, styledSelections: [...initials.fresh.styledSelections], commentedSelections: [...initials.fresh.commentedSelections], textToSpeech: [...initials.fresh.textToSpeech], highlighters: [...initials.fresh.highlighters], availableVoices: [...initials.fresh.availableVoices] });
      // setValues({ content: initials.fresh.content, styledSelections: initials.fresh.styledSelections, commentedSelections: initials.fresh.commentedSelections, textToSpeech: initials.fresh.textToSpeech, highlighters: initials.fresh.highlighters });
      // sObj.displayContentChange = sObj.displayContentChange + 1;
      // selectText(initials.fresh.content, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'fresh'});
      selectText(initials.fresh.content, sObj, initials.fresh.styledSelections, initials.fresh.commentedSelections, {reason: 'fresh'});
      // doScroll(1000, {reason: '', from: ''});
      // alert('* styledSelectionsGlobal from remainingCode others.reasaon not empty: ');
      // alert(remote?styledSelectionsGlobal.map(v=>v.highlighter.backgroundColor).join(', ').toString():styledSelectionsGlobal.map(v=>v.highlighter).join(', ').toString());
    }
  }

  const fetchDetails = (others) => {
    // fresh = {
    //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
    // }
    let data;
    try {
      
      appDataAsync(`${env.url_local_server}/api/workouts/notes/` + sObj.id,'','',remote,0)
      .then(d => {data = d;
        // alert('before parse:'+data);
        // alert('before parse details:'+data.details);
        data = JSON.parse(data);
        // alert('after parse:'+data);
        // alert('after parse details:'+data.details);
        // if(!Array.isArray(data)){data = [data]};
        if(Array.isArray(data)){
          let v = [];
          data = data.map((value) => {v.push(value); return value;}).join(', ');
          data = v;
          // alert('in array:'+data);
          // alert('in array details:'+data.details);
        }
        // alert('fetchDetails');
        initials.fresh.counter = initials.fresh.counter + 1;
        if(Array.isArray(data)){
          initials.fresh.content = data[0]; //only notes expects a single object
        }else{
          initials.fresh.content = data;
        }
        remainingCode(others);
        // sObj.displayContentChange = sObj.displayContentChange + 1;
      })
      .catch(err => {
        initials.fresh.counter = initials.fresh.counter + 1;
        remainingCode(others);
        alert('err:'+err+' dav2 resource: notes ' + sObj.id);
      })
      // const content = await ( await fetch(`${env.url_local_server}/api/workouts/notes/` + sObj.id) ).json();

      // Speech.getAvailableVoicesAsync()
      // .then(d => {availableVoices = d;
      //   counter = counter + 1;
      //   remainingCode();
      // })
      // .catch(err => {
      //   availableVoices = [];
      //   counter = counter + 1;
      //   remainingCode();
      // })

    } catch (error) {
      console.log('display2 overall ' + error);
      alert('display2 overall ' + error);
    }
  };

  const fetchDetailsAsync = async (others) => {
    return new Promise((resolve, reject) => {
      // fresh = {
      //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
      // }
      let data;
      try {
        
        appDataAsync(`${env.url_local_server}/api/workouts/notes/` + sObj.id,'','',remote,0)
        .then(d => {data = d;
          // alert('before parse:'+data);
          // alert('before parse details:'+data.details);
          data = JSON.parse(data);
          // alert('after parse:'+data);
          // alert('after parse details:'+data.details);
          // if(!Array.isArray(data)){data = [data]};
          if(Array.isArray(data)){
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
            // alert('in array:'+data);
            // alert('in array details:'+data.details);
          }
          // alert('fetchDetails');
          // initials.fresh.counter = initials.fresh.counter + 1;
          // if(Array.isArray(data)){
          //   initials.fresh.content = data[0]; //only notes expects a single object
          // }else{
          //   initials.fresh.content = data;
          // }
          // remainingCode(others);

          if(Array.isArray(data)){
            resolve(data[0]);//only notes expects a single object
          }else{
            resolve(data);
          }
        })
        .catch(err => {
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          reject(err);
          alert('err:'+err+' dav2 resource: notes ' + sObj.id);
        })
        // const content = await ( await fetch(`${env.url_local_server}/api/workouts/notes/` + sObj.id) ).json();

        // Speech.getAvailableVoicesAsync()
        // .then(d => {availableVoices = d;
        //   counter = counter + 1;
        //   remainingCode();
        // })
        // .catch(err => {
        //   availableVoices = [];
        //   counter = counter + 1;
        //   remainingCode();
        // })

      } catch (error) {
        console.log('display2 overall ' + error);
        alert('display2 overall ' + error);
      }
    })
  };

  const fetchStyledSelections = (others) => {
      // fresh = {
      //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
      // }
      let data;
      try {
        
        // alert('options.chapter:'+options.chapter);
        // appDataAsync(`${env.url_local_server}/api/workouts/styledselections?title=` + sObj.title + '&chapter=' + options.chapter + '&paragraph=' + options.paragraph + '&_sort=start','','',remote,0)
        // appDataAsync(`${env.url_local_server}/api/workouts/styledselections?title=` + sObj.title + '&_sort=start','','',remote,0)
        appDataAsync(`${env.url_local_server}/api/workouts/styledselections?_sort=start`,'','',remote,0)
        .then(d => {data = d;
          data = JSON.parse(data);
          if(Array.isArray(data)){
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
          }
          // alert(options.chapter);
          // alert(options.paragraph);
          // alert(data);
          // alert('* styledSelections from remainingCode: ');
          // alert(remote?data.map(v=>v.highlighter.backgroundColor).join(', ').toString():data.map(v=>v.highlighter).join(', ').toString());
          // alert('fetchStyledSelections');
          initials.fresh.styledSelections = data;
          initials.fresh.counter = initials.fresh.counter + 1;
          remainingCode(others);
          // sObj.displayContentChange = sObj.displayContentChange + 1;
        })
        .catch(err => {
          initials.fresh.counter = initials.fresh.counter + 1;
          remainingCode(others);
          alert('err:'+err+' dav2 resource: styledselections ' + sObj.title);
        })
        // const styledSelections = await ( await fetch(`${env.url_local_server}/api/workouts/styledselections?title=` + sObj.title + '&_sort=start') ).json();

        // Speech.getAvailableVoicesAsync()
        // .then(d => {availableVoices = d;
        //   counter = counter + 1;
        //   remainingCode();
        // })
        // .catch(err => {
        //   availableVoices = [];
        //   counter = counter + 1;
        //   remainingCode();
        // })

      } catch (error) {
        console.log('display2 overall ' + error);
        alert('display2 overall ' + error);
        // reject(error);
      }
  };
  const fetchStyledSelectionsAsync = async (others) => {
    return new Promise((resolve, reject) => {
      // fresh = {
      //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
      // }
      let data;
      try {
        
        // alert('options.chapter:'+options.chapter);
        // appDataAsync(`${env.url_local_server}/api/workouts/styledselections?title=` + sObj.title + '&chapter=' + options.chapter + '&paragraph=' + options.paragraph + '&_sort=start','','',remote,0)
        // appDataAsync(`${env.url_local_server}/api/workouts/styledselections?title=` + sObj.title + '&_sort=start','','',remote,0)
        appDataAsync(`${env.url_local_server}/api/workouts/styledselections?_sort=start`,'','',remote,0)
        .then(d => {data = d;
          data = JSON.parse(data);
          if(Array.isArray(data)){
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
          }
          // alert(options.chapter);
          // alert(options.paragraph);
          // alert(data);
          // alert('* styledSelections from remainingCode: ');
          // alert(remote?data.map(v=>v.highlighter.backgroundColor).join(', ').toString():data.map(v=>v.highlighter).join(', ').toString());
          // initials.fresh.styledSelections = data;
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          resolve(data);
        })
        .catch(err => {
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          reject(err);
          alert('err:'+err+' dav2 resource: styledselections ' + sObj.title);
        })
        // const styledSelections = await ( await fetch(`${env.url_local_server}/api/workouts/styledselections?title=` + sObj.title + '&_sort=start') ).json();

        // Speech.getAvailableVoicesAsync()
        // .then(d => {availableVoices = d;
        //   counter = counter + 1;
        //   remainingCode();
        // })
        // .catch(err => {
        //   availableVoices = [];
        //   counter = counter + 1;
        //   remainingCode();
        // })

      } catch (error) {
        console.log('display2 overall ' + error);
        alert('display2 overall ' + error);
        // reject(error);
      }
    })
  };

  const fetchCommentedSelections = (others) => {
      // fresh = {
      //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
      // }
      let data;
      try {
        
        // appDataAsync(`${env.url_local_server}/api/workouts/commentedselections?title=` + sObj.title + '&chapter=' + options.chapter + '&paragraph=' + options.paragraph + '&_sort=start','','',remote,0)
        // appDataAsync(`${env.url_local_server}/api/workouts/commentedselections?title=` + sObj.title + '&_sort=start','','',remote,0)
        appDataAsync(`${env.url_local_server}/api/workouts/commentedselections?_sort=start`,'','',remote,0)
        .then(d => {data = d;
          data = JSON.parse(data);
          if(Array.isArray(data)){
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
          }
          // alert('fetchCommentedSelections');
          initials.fresh.commentedSelections = data;
          initials.fresh.counter = initials.fresh.counter + 1;
          remainingCode(others);
          // sObj.displayContentChange = sObj.displayContentChange + 1;
        })
        .catch(err => {
          initials.fresh.counter = initials.fresh.counter + 1;
          remainingCode(others);
          // alert('err:'+err+' dav2 resource: commentedselections '+ sObj.title);
        })
        // const commentedSelections = await ( await fetch(`${env.url_local_server}/api/workouts/commentedselections?title=` + sObj.title + '&_sort=start') ).json();

        // Speech.getAvailableVoicesAsync()
        // .then(d => {availableVoices = d;
        //   counter = counter + 1;
        //   remainingCode();
        // })
        // .catch(err => {
        //   availableVoices = [];
        //   counter = counter + 1;
        //   remainingCode();
        // })

      } catch (error) {
        console.log('display2 overall commentedselections ' + error);
        alert('display2 overall commentedselections ' + error);
        // reject(error);
      }
  };
  const fetchCommentedSelectionsAsync = async (others) => {
    return new Promise((resolve, reject) => {
      // fresh = {
      //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
      // }
      let data;
      try {
        
        // appDataAsync(`${env.url_local_server}/api/workouts/commentedselections?title=` + sObj.title + '&chapter=' + options.chapter + '&paragraph=' + options.paragraph + '&_sort=start','','',remote,0)
        // appDataAsync(`${env.url_local_server}/api/workouts/commentedselections?title=` + sObj.title + '&_sort=start','','',remote,0)
        appDataAsync(`${env.url_local_server}/api/workouts/commentedselections?_sort=start`,'','',remote,0)
        .then(d => {data = d;
          data = JSON.parse(data);
          if(Array.isArray(data)){
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
          }
          // initials.fresh.commentedSelections = data;
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          resolve(data);
        })
        .catch(err => {
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          reject(err);
          // alert('err:'+err+' dav2 resource: commentedselections '+ sObj.title);
        })
        // const commentedSelections = await ( await fetch(`${env.url_local_server}/api/workouts/commentedselections?title=` + sObj.title + '&_sort=start') ).json();

        // Speech.getAvailableVoicesAsync()
        // .then(d => {availableVoices = d;
        //   counter = counter + 1;
        //   remainingCode();
        // })
        // .catch(err => {
        //   availableVoices = [];
        //   counter = counter + 1;
        //   remainingCode();
        // })

      } catch (error) {
        console.log('display2 overall commentedselections ' + error);
        alert('display2 overall commentedselections ' + error);
        // reject(error);
      }
    })//end of promise
  };

  const fetchTextToSpeech = (others) => {
    // fresh = {
    //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
    // }
    let data;
    try {
      
      // appDataAsync(`${env.url_local_server}/api/workouts/texttospeech?title=` + sObj.title + '&_sort=id','','',remote,0)
      appDataAsync(`${env.url_local_server}/api/workouts/texttospeech?_sort=id`,'','',remote,0)
      .then(d => {data = d;
        data = JSON.parse(data);
        if(Array.isArray(data)){
          let v = [];
          data = data.map((value) => {v.push(value); return value;}).join(', ');
          data = v;
        }
        // alert('fetchTextToSpeech');
        initials.fresh.textToSpeech = data;
        initials.fresh.counter = initials.fresh.counter + 1;
        remainingCode(others);
        // sObj.displayContentChange = sObj.displayContentChange + 1;
      })
      .catch(err => {
        initials.fresh.counter = initials.fresh.counter + 1;
        remainingCode(others);
        // alert('err:'+err+' dav2 resource: texttospeech '+ sObj.title);
      })
      // const textToSpeech = await ( await fetch(`${env.url_local_server}/api/workouts/texttospeech?title=` + sObj.title + '&_sort=start') ).json();

      // Speech.getAvailableVoicesAsync()
      // .then(d => {availableVoices = d;
      //   counter = counter + 1;
      //   remainingCode();
      // })
      // .catch(err => {
      //   availableVoices = [];
      //   counter = counter + 1;
      //   remainingCode();
      // })

    } catch (error) {
      console.log('display2 overall texttospeech ' + error);
      alert('display2 overall texttospeech ' + error);
    }
  };

  const fetchTextToSpeechAsync = async (others) => {
    return new Promise((resolve, reject) => {
      // fresh = {
      //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
      // }
      let data;
      try {
        
        // appDataAsync(`${env.url_local_server}/api/workouts/texttospeech?title=` + sObj.title + '&_sort=id','','',remote,0)
        appDataAsync(`${env.url_local_server}/api/workouts/texttospeech?_sort=id`,'','',remote,0)
        .then(d => {data = d;
          data = JSON.parse(data);
          if(Array.isArray(data)){
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
          }
          // alert('fetchTextToSpeech');
          // initials.fresh.textToSpeech = data;
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          resolve(data);
        })
        .catch(err => {
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          reject(err);
          // alert('err:'+err+' dav2 resource: texttospeech '+ sObj.title);
        })
        // const textToSpeech = await ( await fetch(`${env.url_local_server}/api/workouts/texttospeech?title=` + sObj.title + '&_sort=start') ).json();

        // Speech.getAvailableVoicesAsync()
        // .then(d => {availableVoices = d;
        //   counter = counter + 1;
        //   remainingCode();
        // })
        // .catch(err => {
        //   availableVoices = [];
        //   counter = counter + 1;
        //   remainingCode();
        // })

      } catch (error) {
        console.log('display2 overall texttospeech ' + error);
        alert('display2 overall texttospeech ' + error);
      }
    })
  };

  const fetchHighlighters = (others) => {
    // fresh = {
    //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
    // }
    let data;
    try {

      appDataAsync(`${env.url_local_server}/api/workouts/highlighters`,'','',remote,0)
      .then(d => {data = d;
        data = JSON.parse(data);
        if(Array.isArray(data)){
          let v = [];
          data = data.map((value) => {v.push(value); return value;}).join(', ');
          data = v;
        }
        // alert('fetchHighlighters');
        initials.fresh.highlighters = data;
        initials.fresh.counter = initials.fresh.counter + 1;
        remainingCode(others);
        // sObj.displayContentChange = sObj.displayContentChange + 1;
      })
      .catch(err => {
        initials.fresh.counter = initials.fresh.counter + 1;
        remainingCode(others);
        // alert('err:'+err+' dav2 resource: highlighters ');
      })
      // const highlighters = await (await fetch(`${env.url_local_server}/api/workouts/highlighters`)).json();

      // Speech.getAvailableVoicesAsync()
      // .then(d => {availableVoices = d;
      //   counter = counter + 1;
      //   remainingCode();
      // })
      // .catch(err => {
      //   availableVoices = [];
      //   counter = counter + 1;
      //   remainingCode();
      // })

    } catch (error) {
      console.log('display2 overall highlighters ' + error);
      alert('display2 overall highlighters ' + error);
    }
  };

  const fetchHighlightersAsync = async (others) => {
    return new Promise((resolve, reject) => {
      // fresh = {
      //   counter: fresh.counter, content: fresh.content, styledSelections: fresh.styledSelections, commentedSelections: fresh.commentedSelections, textToSpeech: fresh.textToSpeech, highlighters: fresh.highlighters, availableVoices: fresh.availableVoices
      // }
      let data;
      try {

        appDataAsync(`${env.url_local_server}/api/workouts/highlighters`,'','',remote,0)
        .then(d => {data = d;
          data = JSON.parse(data);
          if(Array.isArray(data)){
            let v = [];
            data = data.map((value) => {v.push(value); return value;}).join(', ');
            data = v;
          }
          // alert('fetchHighlighters');
          // initials.fresh.highlighters = data;
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          resolve(data);
        })
        .catch(err => {
          // initials.fresh.counter = initials.fresh.counter + 1;
          // remainingCode(others);
          reject(err);
          // alert('err:'+err+' dav2 resource: highlighters ');
        })
        // const highlighters = await (await fetch(`${env.url_local_server}/api/workouts/highlighters`)).json();

        // Speech.getAvailableVoicesAsync()
        // .then(d => {availableVoices = d;
        //   counter = counter + 1;
        //   remainingCode();
        // })
        // .catch(err => {
        //   availableVoices = [];
        //   counter = counter + 1;
        //   remainingCode();
        // })

      } catch (error) {
        console.log('display2 overall highlighters ' + error);
        alert('display2 overall highlighters ' + error);
      }
    })
  };

  useEffect(() => {
    
    if(initials.refreshCount !== 0){
    // if((initials.isBack === false) || initials.refreshCount !== 0){
    // if(displayContentChange === 0){
      
      // method 1
      fetchDetails({reason: '', what: ''});
      fetchStyledSelections({reason: '', what: ''});
      fetchCommentedSelections({reason: '', what: ''});
      fetchTextToSpeech({reason: '', what: ''});
      fetchHighlighters({reason: '', what: ''});

      // method 2
      // fetchDetailsAsync({reason: '', what: ''})
      //   .then(d => {
      //     initials.fresh.content = d;
      //     handleSetGlobal({ content: initials.fresh.content });
      //     // sObj.displayContentChange = sObj.displayContentChange + 1;
      //     // initials.fresh.counter = initials.fresh.counter + 1;
      //   })
      //   .catch(err => {
      //     alert(err);
      //   })

      // fetchStyledSelectionsAsync({reason: '', what: ''})
      //   .then(d => {
      //     initials.fresh.styledSelections = d;
      //     handleSetGlobal({ styledSelections: [...initials.fresh.styledSelections] });
      //     // sObj.displayContentChange = sObj.displayContentChange + 1;
      //     // initials.fresh.counter = initials.fresh.counter + 1;
      //   })
      //   .catch(err => {
      //     alert(err);
      //   })

      // fetchCommentedSelectionsAsync({reason: '', what: ''})
      //   .then(d => {
      //     initials.fresh.commentedSelections = d;
      //     handleSetGlobal({ commentedSelections: [...initials.fresh.commentedSelections] });
      //     // sObj.displayContentChange = sObj.displayContentChange + 1;
      //     // initials.fresh.counter = initials.fresh.counter + 1;
      //   })
      //   .catch(err => {
      //     alert(err);
      //   })

      // fetchTextToSpeechAsync({reason: '', what: ''})
      //   .then(d => {
      //     initials.fresh.textToSpeech = d;
      //     handleSetGlobal({ textToSpeech: [...initials.fresh.textToSpeech] });
      //     // sObj.displayContentChange = sObj.displayContentChange + 1;
      //     // initials.fresh.counter = initials.fresh.counter + 1;
      //   })
      //   .catch(err => {
      //     alert(err);
      //   })

      // fetchHighlightersAsync({reason: '', what: ''})
      //   .then(d => {
      //     initials.fresh.higlighters = d;
      //     handleSetGlobal({ highlighters: [...initials.fresh.highlighters] });
      //     // sObj.displayContentChange = sObj.displayContentChange + 1;
      //     // initials.fresh.counter = initials.fresh.counter + 1;
      //   })
      //   .catch(err => {
      //     alert(err);
      //   })

      console.log('display useEffect if');
    }else{
      // console.log('part 2');
      // fetchDetails();
      // console.log(initials.global);
      // selectText(item, sObj, initials.global.styledSelections, initials.global.commentedSelections);
      // selectText(items[parseInt(sObj.mainposition)], sObj, sObj.styledSelections, sObj.commentedSelections);
      // console.log(item);
      // console.log(values.content);
      // alert(values.content);

      // console.log('useEffect '+initials.isBack );
      // if(initials.isBack === false){
      //   displayContentChangeRedundantCheck = 0;
      // }else{
      //   initials.isBack = false;
      // }

      // initials.isBack = true;//means on Display
      // sObj.displayContentChange = sObj.displayContentChange + 1;//means on Display
      
      // if(displayContentChange !== 0) displayContentChangeRedundantCheck = 0;
      // // setValues({ content: item, styledSelections: sObj.styledSelections, commentedSelections: sObj.commentedSelections, textToSpeech: sObj.textToSpeech, highlighters: sObj.highlighters });
      // if(displayContentChangeRedundantCheck === 0){
      //   selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'back'});//use this instead of fetchDetails to speed things up
      //   displayContentChangeRedundantCheck = displayContentChangeRedundantCheck + 1;
      // }else{
      //   displayContentChangeRedundantCheck = 0;
      //   // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections);//use this instead of fetchDetails to speed things up
      // }

      // handleSetGlobal({ styledSelections: initials.fresh.styledSelections, commentedSelections: initials.fresh.commentedSelections, textToSpeech: initials.fresh.textToSpeech, highlighters: initials.fresh.highlighters, availableVoices: initials.fresh.availableVoices, refDisplay: refDisplay, refDisplayParent: refDisplayParent });
      // setValues({ content: initials.fresh.content, styledSelections: initials.fresh.styledSelections, commentedSelections: initials.fresh.commentedSelections, textToSpeech: initials.fresh.textToSpeech, highlighters: initials.fresh.highlighters });
      // setCharacterCheck(false);
      // fresh.counter = 0;
      // initials.refreshCount = 0;
      // initials.isBack = true;//means on Display
      // checkMeasurement({reason: 'characterCheck', trig: 'useEffectElse'});
      // if(isContentFlow){checkMeasurement({reason: 'useEffectElse'})}else{initials.measured = false; initials.measuredLine = false;};
      // checkMeasurement({reason: 'useEffectElse'});
      // checkMeasurement({reason: 'measuredChar'});
      // sObj.displayContentChange = sObj.displayContentChange + 1;//means on Display
      // sObj.displayContentChange = 0;
      selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'back'});//use this instead of fetchDetails to speed things up
      // doScroll(1000, {reason: '', from: ''});
      // alert('* styledSelectionsGlobal from display useEffect else : ');
      // alert(remote?styledSelectionsGlobal.map(v=>v.highlighter.backgroundColor).join(', ').toString():styledSelectionsGlobal.map(v=>v.highlighter).join(', ').toString());
      console.log('display useEffect else');
    }
    // if(displayContentChange !== sObj.displayContentChange) fetchDetails();

    

    isMounted = true;
    return () => { 
      isMounted = false; console.log('Display unmounted.');
    }
  }, [])  

  useEffect(() => {
    console.log('display useeffect dependencies for options.chapter');
    // if(remote){
      if(sObj.displayContentChange !== 0){

        if(options.from.toLowerCase() !== 'search'){

          initials.selectionCounter = -1;
          // if(obj && obj.length > 0){
            if(options.view.toLowerCase() === 'selected'){
              // alert('in useEffect options.chapter: ' + initials.content);
              if(initials.loading){
                initials.loading = false;
                // setLoading(false);
                // sObj.displayContentChange = sObj.displayContentChange + 1;
                // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.chapter'});
              }
              // checkMeasurement({reason: 'options.chapter'});
              sObj.displayContentChange = sObj.displayContentChange + 1;
              selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.chapter'});
            }else{
            // console.log('ooooooo, came oooooooooooooooooooo');

            // initials.measured = false; setMeasured(initials.measured);
            sObj.displayContentChange = sObj.displayContentChange + 1;
            selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.chapter'});
            // sObj.displayChapterChange = sObj.displayChapterChange + 1;
            }

            // initials.selectionCounter = -1;
            // doScroll(1000, {reason: 'options.chapter', from: ''});
          // }

        }
      };
    // }
  }, [options.chapter]) //customFontFamily, customFontSize

  useEffect(() => {
    console.log('display useeffect dependencies for options.view');

    // if(remote){
      if(sObj.displayContentChange !== 0){
        
        if(options.from.toLowerCase() !== 'search'){

          initials.selectionCounter = -1;
          // if(obj && obj.length > 0){
            if(options.view.toLowerCase() === 'selected'){
              // alert('in useEffect options.view: ' + initials.content);
              if(initials.loading){
                initials.loading = false;
                // setLoading(false);
                // sObj.displayContentChange = sObj.displayContentChange + 1;
                selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.view'});
              }
              // sObj.displayContentChange = sObj.displayContentChange + 1;
              // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.view'});
            }else{

              // alert('useEffect for options.view LOL..... hahaha.......... options.previousView: ' + options.previousView + ' options.view: ' + options.view);
              // if(options.previousView.toLowerCase() !== 'matches'){
              sObj.displayContentChange = sObj.displayContentChange + 1;
              selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.view'});
              // options.previousView = 'Styled';
              // }
              
            }

            // if(options.previousView.toLowerCase() === options.view.toLowerCase()) initials.selectionCounter = -1;
            // initials.selectionCounter = -1;
            // doScroll(1000, {reason: 'options.view', from: ''});
          // }

        }
      };
      
    // }
  }, [options.view])
  
  useEffect(() => {
    console.log('display useeffect dependencies for modalMode ' + ' initials.isBack: ' + initials.isBack + ' sObj.displayContentChange: ' + sObj.displayContentChange);
    
    if(options.from.toLowerCase() !== 'search'){
      // // alert('display useeffect dependencies for modalMode ' + ' initials.isBack: ' + initials.isBack + ' sObj.displayContentChange: ' + sObj.displayContentChange);
      // // if(sObj.displayContentChange !== 0){
      // // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'modalMode'});//use this instead of fetchDetails to speed things up
      // // }
      // if(sObj.displayContentChange !== 0) doScroll(1000, {reason: 'modalMode', from: ''});
    }
  }, [modalMode])

  useEffect(() => {
    console.log('display useeffect dependencies for modalOpen');
    
    if(options.from.toLowerCase() !== 'search'){
      // if(sObj.displayContentChange !== 0){
      // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'modalOpen'});//use this instead of fetchDetails to speed things up
      // }
      if(!modalOpen && sObj.displayContentChange !== 0) doScroll(1000, {reason: 'modalOpen', from: ''});
    }
  }, [modalOpen])

  useEffect(() => {
    console.log('display useeffect dependencies for customFontFamily');
    if(sObj.displayContentChange !== 0){

      if(initials.selectionCounter !== -1){
        // if(isContentFlow){checkMeasurement({reason: 'customFontFamily'})}else{initials.measured = false; initials.measuredLine = false;};
        checkMeasurement({reason: 'customFontFamily'});
        // checkMeasurement({reason: 'measuredChar'});
        // setCharacterCheck(true);
        // checkMeasurement({reason: 'characterCheck'});

        sObj.displayContentChange = sObj.displayContentChange + 1;
        selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'customFontFamily'});
        doScroll(1000, {reason: 'customFontFamily', from: ''});
      }

    };
    
  }, [customFontFamily])

  useEffect(() => {
    console.log('display useeffect dependencies for customFontSize');
    if(sObj.displayContentChange !== 0){

      if(initials.selectionCounter !== -1){
        // if(isContentFlow){checkMeasurement({reason: 'customFontSize'})}else{initials.measured = false; initials.measuredLine = false;};
        checkMeasurement({reason: 'customFontSize'});
        // checkMeasurement({reason: 'measuredChar'});
        // setCharacterCheck(true);
        // checkMeasurement({reason: 'characterCheck'});

        sObj.displayContentChange = sObj.displayContentChange + 1;
        selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'customFontSize'});
        doScroll(1000, {reason: 'customFontSize', from: ''});
      }

    };
    
  }, [customFontSize])

  // useEffect(() => {
  //   console.log('display useeffect dependencies for sObj.displayChapterChange');
    
  //   if(remote){
  //     if(sObj.displayContentChange !== 0){

  //       if(options.from.toLowerCase() !== 'search'){
  //         // if(isContentFlow){checkMeasurement({reason: 'sObj.displayChapterChange'})}else{initials.measured = false; initials.measuredLine = false;};
  //         // checkMeasurement({reason: 'sObj.displayChapterChange'});
  //         // checkMeasurement({reason: 'measuredChar'});

  //         sObj.displayContentChange = sObj.displayContentChange + 1;
  //         // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'sObj.displayChapterChange'});
  //       }
  //     };

  //     // if(sObj.displayContentChange !== 0) doScroll(1000, {reason: '', from: ''});
  //     // doScroll(1000, {reason: '', from: ''});
  //   }
  // }, [sObj.displayChapterChange])

  // useEffect(() => {
  //   console.log('display useeffect dependencies for rangesSelected2.length, rangesMatched2.length, rangesStyled2.length, rangesCommented2.length');
  //   // initials.measured = true;
  //   // initials.styledMeasuredCounter = 0;
  //   // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: ''});
  //   if(sObj.displayContentChange !== 0) doScroll(1000, {reason: '', from: ''});
  // }, [rangesSelected2.length, rangesMatched2.length, rangesStyled2.length, rangesCommented2.length]) //SelectedComponents.length

  // useEffect(() => {
  //   console.log('display useeffect dependencies for rangesSelected2.length');
  //   // initials.measured = true;
  //   if(sObj.displayContentChange !== 0) doScroll(1000, {reason: '', from: ''});
  // }, [rangesSelected2.length]) //SelectedComponents.length

  // useEffect(() => {
  //   console.log('display useeffect dependencies for rangesMatched2.length');
  //   // initials.measured = true;
  //   if(sObj.displayContentChange !== 0) doScroll(1000, {reason: '', from: ''});
  // }, [rangesMatched2.length]) //MatchesComponents.length //options.view, options.chapter, customFontFamily, customFontSize, options.position, mode
  
  // useEffect(() => {
  //   console.log('display useeffect dependencies for rangesStyled2.length');
  //   // initials.measured = true;
  //   if(sObj.displayContentChange !== 0) doScroll(1000, {reason: '', from: ''});
  // }, [rangesStyled2.length]) //StyledComponents.length

  // useEffect(() => {
  //   console.log('display useeffect dependencies for rangesCommented2.length');
  //   // initials.measured = true;
  //   if(sObj.displayContentChange !== 0) doScroll(1000, {reason: '', from: ''});
  // }, [rangesCommented2.length]) //CommentedComponents.length

  useEffect(() => {
    console.log('display useeffect dependencies for formatting1');
    if(sObj.displayContentChange !== 0){

      if(initials.selectionCounter !== -1){
        // if(isContentFlow){checkMeasurement({reason: 'formatting1'})}else{initials.measured = false; initials.measuredLine = false;};
        // checkMeasurement({reason: 'formatting1'});
        // checkMeasurement({reason: 'measuredChar'});
        // setCharacterCheck(true);
        // checkMeasurement({reason: 'characterCheck'});

        if(!formatting1){//THIS IS RE-INITIALIZED IN THE LAST USEEFFECT TO selectedFresh
          selection = {}; selected = [];
          sObj.displayContentChange = sObj.displayContentChange + 1;
          selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'formatting1'});
        }else{
          // let cur = options.view;

          // !options.previousView?(options.previousView = options.view):(!options.view?(options.view = options.previousView):null);
          // if(options.view.toLowerCase() === 'matches'){// to make formatting not to take place on Matches
          //   options.previousView = 'Styled';
          //   options.view = 'Styled';
          //   setCurrentView('Styled');
          // }

          sObj.displayContentChange = sObj.displayContentChange + 1;
          selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'formatting1'});
        }
        // options.previousView = 'Styled';

        console.log(selection);
        console.log(options.position);
        doScroll(1000, {reason: 'formatting1', from: ''});
      }
    };
    
  }, [formatting1])

  useEffect(() => {
    console.log('display useeffect dependencies for initials.selectionCounter');

    if(remote){
      if(sObj.displayContentChange !== 0){
        // alert('useEffect for initials.selectionCounter: ' + initials.selectionCounter);
        if(initials.selectionCounter !== -1){
          if(!formatting1){//THIS IS RE-INITIALIZED IN THE LAST USEEFFECT TO selectedFresh
            // alert('useEffect for initials.selectionCounter: not formatting1');
            selection = {}; selected = [];
            sObj.displayContentChange = sObj.displayContentChange + 1;
            selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'initials.selectionCounter'});
          }else{
            // let cur = options.view;
            // alert('useEffect for initials.selectionCounter: formatting1');
            // !options.previousView?(options.previousView = options.view):(!options.view?(options.view = options.previousView):null);
            // if(options.view.toLowerCase() === 'matches'){// to make formatting not to take place on Matches
            //   options.previousView = 'Styled';
            //   options.view = 'Styled';
            //   setCurrentView('Styled');
            // }

            sObj.displayContentChange = sObj.displayContentChange + 1;
            selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'initials.selectionCounter'});
          }
        }      
      };
    }
    
  }, [initials.selectionCounter])

  // useEffect(() => {
  //   console.log('display useeffect dependencies for options.position');
  //   doScroll(1000, {reason: '', from: ''});
  // }, [options.position])

  // useEffect(() => {
  //   console.log('display useeffect dependencies for mode');
  //   doScroll(1000, {reason: '', from: ''});
  // }, [mode])

  // useEffect(() => {
  //   console.log('display useeffect dependencies for initials.fresh.counter');
  //   // alert('useEffect run for initials.fresh.counter: ' + initials.fresh.counter);
  //   // if(sObj.displayContentChange !== 0){
  //     // if(initials.fresh.counter !== 0){
  //     if(initials.fresh.counter === 5){
  //       alert('useEffect run for initials.fresh.counter: ' + initials.fresh.counter);
  //       if(options.view.toLowerCase() === 'matches'){
  //         if(options.from.toLowerCase() === 'display'){          
  //           // sObj.displayContentChange = sObj.displayContentChange + 1;
  //           // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'initials.fresh.counter'});
  //         }
  //       }else{
  //           // sObj.displayContentChange = sObj.displayContentChange + 1;
  //           // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'initials.fresh.counter'});
  //           selectText(item, sObj, initials.fresh.styledSelections, initials.fresh.commentedSelections, {reason: 'initials.fresh.counter'});
  //       }
  //       initials.fresh.counter = 0;
  //     }
  //     // if(initials.fresh.counter === 5){
  //     //   initials.fresh.counter = 0;
  //     // }
  //   // };
  // }, [initials.fresh.counter])

  useEffect(() => {
    console.log('display useeffect dependencies for options.from');
    if(sObj.displayContentChange !== 0){

      if(options.from.toLowerCase() !== 'search'){

        if(initials.loading){
          initials.loading = false;
          // setLoading(false);
          // sObj.displayContentChange = sObj.displayContentChange + 1;
          selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'initials.loading'});
        }

        if(options.view.toLowerCase() === 'matches'){
          // alert("useEffect options.from StyledComponents: " + StyledComponents.length + ' initials.selectionCounter: ' + initials.selectionCounter);
          if(options.from&&options.from.toLowerCase().slice(0,7) === 'display'){
            
            // alert('running options.from useEffect');
            if(initials.isContentPartial){
              // handleStop({reason: '', what: 'ontextlayout', type: 'stop'});
              initials.selectionCounter = -1;
              sObj.displayContentChange = sObj.displayContentChange + 1;
              selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.from'});
            }else{
              // handleStop({reason: '', what: 'ontextlayout', type: 'stop'});
              initials.selectionCounter = -1;
              sObj.displayContentChange = sObj.displayContentChange + 1;
              selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.from'});
            }
            // doScroll(1000, {reason: 'options.from', from: ''});
          }else{
            alert('nooo.....................: ' + options.from);
          }
        }else{
          // alert("useEffect options.from StyledComponents: " + StyledComponents.length + ' initials.selectionCounter: ' + initials.selectionCounter);
          if(options.from&&options.from.toLowerCase().slice(0,7) === 'display'){
            
            // alert('running options.from useEffect');
            if(initials.isContentPartial){
              // handleStop({reason: '', what: 'ontextlayout', type: 'stop'});
              initials.selectionCounter = -1;
              // alert('useEffect options.from ....hhhhmmmmmmmmmmmmmmmmmmmm....................');
              sObj.displayContentChange = sObj.displayContentChange + 1;
              selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.from'});
            }else{
              // handleStop({reason: '', what: 'ontextlayout', type: 'stop'});
              initials.selectionCounter = -1;
              // alert('useEffect options.from ....hhhhmmmmmmmmmmmmmmmmmmmm....................');
              sObj.displayContentChange = sObj.displayContentChange + 1;
              selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.from'});
            }
            // doScroll(1000, {reason: 'options.from', from: ''});
          }else{
            alert('nooo.....................: ' + options.from);
          }
          
        }
      }

    };
    
  }, [options.from])

  useEffect(() => {
    console.log('display useeffect dependencies for options.position');
    if(sObj.displayContentChange !== 0){
      
      if(options.from.toLowerCase() !== 'search'){
        // sObj.displayContentChange = sObj.displayContentChange + 1;
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'options.position'});
        // initials.selectionCounter = -1;

        // let offset = parseInt(item.chapters.split(',')[options.chapter]);
        // options.position = rangesStyled2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
        // if(options.position === -1) options.position = 0;

        doScroll(1000, {reason: 'options.position', from: ''});
      }
    };
    
  }, [options.position])

  // useEffect(() => {
  //   console.log('display useeffect dependencies for initials.onTextLayoutCounter');
  //   if(sObj.displayContentChange !== 0){
      
  //     if(options.from.toLowerCase() !== 'search'){
  //       // sObj.displayContentChange = sObj.displayContentChange + 1;
  //       // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'initials.onTextLayoutCounter'});

  //       doScroll(1000, {reason: 'initials.onTextLayoutCounter', from: ''});
  //     }
  //   };
    
  // }, [initials.onTextLayoutCounter])

  // useEffect(() => {
  //   console.log('display useeffect dependencies for reRender');
  //   if(sObj.displayContentChange !== 0){
      
  //     if(options.from.toLowerCase() !== 'search'){
  //       // alert('useEffect reRender');
  //       // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'reRender'});
  //       // options.position = 0;
  //       doScroll(1000, {reason: 'reRender', from: ''});
  //     }
  //   };
    
  // }, [reRender])

  useEffect(() => {
    console.log('display useeffect dependencies for initials.dataCounter');
    if(sObj.displayContentChange !== 0){
      
      if(options.from.toLowerCase() !== 'search'){
        // if(!initials.useScrollView){
        //   if(initials.flatListData.length < 4) alert('useEffect for initials.dataCounter: ' + initials.dataCounter);
        // }else{
        //   if(initials.scrollViewData.length < 4) alert('useEffect for initials.dataCounter: ' + initials.dataCounter);
        // }

        initials.selectionCounter = -1;
        initials.dataCounterPrevious = initials.dataCounter;
        // sObj.displayContentChange = sObj.displayContentChange + 1;
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'initials.dataCounter'});

        // let offset = parseInt(item.chapters.split(',')[options.chapter]);
        // options.position = rangesStyled2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
        // if(options.position === -1) options.position = 0;
        // doScroll(1000, {reason: 'initials.dataCounter', from: ''});
      }
    };
    
  }, [initials.dataCounter, initials.dataCounterSame])

  useEffect(() => {
    console.log('display useEffect dependencies for sObj.displayContentChange');
    // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'sObj.displayContentChange'});
    
    // alert('useEffect initials.displayContentChange: ' + initials.displayContentChange + '=' + sObj.displayContentChange + ' : ' + initials.dataCounter + ' : ' + initials.selectionCounter + ' initials.selectText.reason: ' + initials.selectText.reason + ' initials.refreshCount: ' + initials.refreshCount + ' initials.page: ' + initials.page);
    //for first time load
    if(sObj.displayContentChange === 0) {
      if(page.toLowerCase() === 'display2') sObj.displayContentChange = sObj.displayContentChange + 1;// CAUSES A RE-RENDER. VARIABLES ARE UPDATED TO BE IN SYNC
    }else{// for current page Display
      // initializeSelected({});
      if(selection && Object.keys(selection).length !== 0){
        if(selection.chapter !== options.chapter) initializeSelected({});
      }else{
        initializeSelected({});
      }

      if(initials.loading){
        initials.loading = false;
        // setLoading(false);
        // sObj.displayContentChange = sObj.displayContentChange + 1;
        selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'initials.loading'});
      }
    }

    // determine position within current chapter selected
    // if(options.view.toLowerCase() === 'matches'){
    //   if(options.from&&options.from.toLowerCase() === 'search') {
    //     let offset = parseInt(item.chapters.split(',')[options.chapter]);
    //     // console.log('yeeeeeyyyyyyyyyyyyyyyyy................................');
    //     // console.log(matchesGlobal);
    //     // console.log(obj);
    //     // console.log(rangesMatched2);
    //     if(matchesGlobal&&matchesGlobal.length>0&&obj.length>0&&rangesMatched2.length>0){
    //       let matchesIndex = matchesGlobal.findIndex(match=>match.start - offset === obj[0].start);
    //       if(matchesIndex === -1) matchesIndex = 0;
    //       // console.log('matchesIndex: ' + matchesIndex);
    //       let positionDiff = (position - matchesGlobal[matchesIndex].position) < 0?position:position - matchesGlobal[matchesIndex].position;
    //       // let positionDiff = position - (matchesGlobal[matchesIndex].position - matchesGlobal[options.chapter].position);
    //       // let objIndex = obj.findIndex(match=>match.start === matchesGlobal[matchesIndex].start - offset);
    //       // if(objIndex === -1) objIndex = 0;
    //       // console.log('positionDiff: ' + positionDiff);
    //       let actualIndex = rangesMatched2.findLastIndex((item)=>(item.start <= options.start - offset)); 
    //       // let actualIndex = rangesMatched2.findLastIndex((item)=>(item.start===options.start - offset || item.end===options.end - offset)); 
    //       position = actualIndex;//positionDiff
    //       options.position = actualIndex;//positionDiff
    //       scrollToIndex = position;
    //       alert('yeeeeeyyyyyyyy..........2...' + ' options.start: ' + options.start + ' options.end: ' + options.end + ' options.position: ' + options.position);
    //       doScroll(1000, {reason: '', from: ''});
    //       if(scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.chapter === options.chapter).length > 0){
    //         alert('FOUND OOOOOOOO in sObj.displayContentChange');
    //         options.from = 'Display';
    //         doScroll(1000, {reason: '', from: ''});
    //       }
    //       // options.position = rangesMatched2.findLastIndex((item)=>(item.start + offset===selection.start || item.end + offset===selection.end));
    //       // if(options.position === -1) options.position = 0;
    //       // doScroll(1000, {reason: '', from: ''});
    //       // sObj.displayContentChange = sObj.displayContentChange + 1;
    //       // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'save', what: 'search'});
    //     }
    //   }
    // }

    // // if(isContentFlow){checkMeasurement({reason: 'sObj.displayContentChange'})}else{initials.measured = false; initials.measuredLine = false;};
    // checkMeasurement({reason: 'sObj.displayContentChange'});
    // checkMeasurement({reason: 'measuredChar'});

    // console.log(AllCharsLayout);
    // console.log(scrollToIndexCordStyled3);
    // console.log(scrollToIndexCordStyled);
    // let arr = unique(scrollToIndexCordStyled, {});
    // console.log(options.view + ' ----------------: ' + options.chapter);
    // console.log(arr);
    // for(let i = 0; i < arr.length; i++){
    //   console.log(i + ' - ' + ' index: ' + arr[i].index + ' start to end: ' + arr[i].start + ' - ' + arr[i].end + '\n' + initials.content.toString().slice(arr[i].start, arr[i].end));
    // }
    
    // if(options.view.toLowerCase() === 'selected'){
    //   alert(initials.selectedMeasuredCounter + ' - ' + rangesSelected2.length + ' - ' + refSelected.length + ' - ' + SelectedComponents.length + ' :MEASURED Y onTextLayout: ' + scrollToIndexCordSelected2.map(v=>v.y).join(', ') + ' :MEASURED Y: ' + scrollToIndexCordSelected.map(v=>v.y).join(', ') + ' :MEASURED Y Others: ' + scrollToIndexCordSelectedOthers.map(v=>v.y).join(', '));
    // }else{
    //   if(options.view.toLowerCase() === 'matches'){
    //     alert(initials.matchesMeasuredCounter + ' - ' + rangesMatched2.length + ' - ' + refMatches.length + ' - ' + MatchesComponents.length + ' :MEASURED Y onTextLayout: ' + scrollToIndexCordMatches2.map(v=>v.y).join(', ') + ' :MEASURED Y: ' + scrollToIndexCordMatches.map(v=>v.y).join(', ') + ' :MEASURED Y Others: ' + scrollToIndexCordMatchesOthers.map(v=>v.y).join(', '));
    //   }else{
    //     if(options.view.toLowerCase() === 'styled'){
    //       alert(initials.styledMeasuredCounter + ' - ' + rangesStyled2.length + ' - ' + refStyled.length + ' - ' + StyledComponents.length + ' :MEASURED Y onTextLayout: ' + scrollToIndexCordStyled2.map(v=>v.y).join(', ') + ' :MEASURED Y: ' + scrollToIndexCordStyled.map(v=>v.y).join(', ')  + ' :MEASURED Y Others: ' + scrollToIndexCordStyledOthers.map(v=>v.y).join(', ') + 'MEASURED width characterCheck: ' + AllCharsLayout.map(v=>v.width).join(', '));
    //       alert('MEASURED width characterCheck: ' + AllCharsLayout.map(v=>v.width).join(', '));
    //     }else{
    //       if(options.view.toLowerCase() === 'commented'){
    //         alert(initials.commentedMeasuredCounter + ' - ' + rangesCommented2.length + ' - ' + refCommented.length + ' - ' + CommentedComponents.length + ' :MEASURED Y onTextLayout: ' + scrollToIndexCordCommented2.map(v=>v.y).join(', ') + ' :MEASURED Y: ' + scrollToIndexCordCommented.map(v=>v.y).join(', ') + ' :MEASURED Y Others: ' + scrollToIndexCordCommentedOthers.map(v=>v.y).join(', '));
    //       }
    //     }
    //   }
    // }

    // doScroll(1000, {reason: '', from: ''});
    // return () => { console.log('DISPLAY UNMOUNTED') }
  }, [sObj.displayContentChange])

  // useEffect(() => {
  //   console.log('formatting: ' + formatting1);
  //   if(formatting1) selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'selection'});//use this instead of fetchDetails to speed things up
  //   // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: ''});//use this instead of fetchDetails to speed things up
  //   // doScroll(1000, {reason: '', from: ''});
  // }, [displayContentChange])

  // useEffect(() => {
  //   console.log('display useeffect dependencies for initials.measured');
  //   // initials.measured = true;
  //   selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: ''});
  //   // if(sObj.displayContentChange !== 0) doScroll(1000, {reason: '', from: ''});

  //   // //for first time load
  //   // if(initials.measured && sObj.displayContentChange === 0) {
  //   //   sObj.displayContentChange = sObj.displayContentChange + 1;//means on Display
  //   //   initials.isBack = true;
  //   // }
  // }, [initials.measured])

  // alert('in render scrollToIndexCordStyled2 length: ' + scrollToIndexCordStyled2.filter(v=>v.y !== 0 && v.chapter === options.chapter).length);
  let retVal;
  switch(page) {
    case 'Search2':
      retVal = () => <Search2 />
      break;
    default:
      retVal = () => (
        <View style={{ flex: 1, width: '100%', height: '100%', borderTopWidth: 20, borderTopColor: '#000000' }}>

          <View style={{ opacity: 1, zIndex: 10, position: 'relative', top: 0, bottom: 'auto', width: '100%', backgroundColor: colors.secondary[9] }}>
            <Text style={ { width: '100%', textAlign: 'center', backgroundColor: colors.secondary[1], color: colors.primary[1], fontSize: Dimensions.get('window').width < 412?20:30, fontWeight: 'bold' } }>EXPOSITION OF DAMNABLE HERESIES (EODH)</Text>
            <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', backgroundColor: colors.secondary[9], color: colors.primary[1] }}>
              
              <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', backgroundColor: colors.secondary[9], color: colors.primary[1] }}>
                <View style={{ display: !formatting?'flex':'flex', flex: 1, width: '100%', justifyContent: 'flex-start', alignItems: 'flex-start'}}>
                  <TouchableHighlight onPress={(e)=>{handleClick('close', handleClickOpen);}} onLongPress={ ()=>{  } }>
                  <MaterialIcons 
                    name='arrow-back'
                    size={34} 
                    style={{...globalStyles.appBarButton, color: colors.primary[9]}}
                  />
                  </TouchableHighlight>
                </View>
                <View style={{ display: !formatting?'flex':'flex', flex: 1, width: '100%', justifyContent: 'flex-start', alignItems: 'flex-start'}}>
                  <TouchableHighlight onPress={ ()=> { handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); setModalMode('matches'); setModalOpen(!modalOpen); }} onLongPress={ ()=>{  }}>
                  <MaterialIcons 
                    name='search'//arrow-back
                    size={34} 
                    style={{...globalStyles.appBarButton, color: colors.primary[9]}}
                  />
                  </TouchableHighlight>
                </View>

                <View style={{display: !formatting?'flex':'flex', flex: 6, flexDirection: 'row', width: '100%', justifyContent: 'center'}}>
                  {/* <TouchableHighlight onLongPress={(e)=>setAddFont(!addFont)} onPress={(e)=>{handleMediaClick(e, 'stop', ''); (options.chapter > 0)?((options.paragraph !== -1)?(options.chapterParagraph !== -1 && options.chapterParagraph >= 0?displayUri(item, items, {chapter: options.chapter, paragraph: item.paragraphs.split(",").findIndex(paragraph => parseInt(paragraph) === parseInt(options.chapterParagraphs[options.chapterParagraph-1])), chapterParagraph: options.chapterParagraph-1}, options.mainposition, options.position, 'Display2'):displayUri(item, items, {chapter: options.chapter-1, paragraph: -1}, options.mainposition, options.position, 'Display2')):displayUri(item, items, {chapter: options.chapter-1, paragraph: -1}, options.mainposition, options.position, 'Display2')):null }}>
                  <MaterialIcons 
                    name='first-page'
                    size={34} 
                    style={{...globalStyles.appBarButton, color: colors.primary[9]}}
                  />
                  </TouchableHighlight> */}
                  {/* <TouchableHighlight onLongPress={(e)=>{handleCustomFontSize('');}} onPress={(e)=>{ handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick(e, 'stop', '', initials.content); if(options.view.toLowerCase() === 'selected'){initials.loading = true}; options.position = 0; initials.dataCounter = 1; selection = {}; selected = []; styledSelectionsGlobal2 = []; (options.chapter > 0)?((options.paragraph !== -1)?(options.chapterParagraph !== -1 && options.chapterParagraph >= 0?displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: item.paragraphs.split(",").findIndex(paragraph => parseInt(paragraph) === parseInt(options.chapterParagraphs[options.chapterParagraph-1])), chapterParagraph: options.chapterParagraph-1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2'):displayUri(item, items, {title: options.title, chapter: options.chapter-1, paragraph: -1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2')):displayUri(item, items, {title: options.title, chapter: options.chapter-1, paragraph: -1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2')):null }}> */}
                  <TouchableHighlight onLongPress={(e)=>{handleCustomFontSize('');}} onPress={(e)=>{ handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick(e, 'stop', '', initials.content); if(options.view.toLowerCase() === 'selected'){initials.loading = true}; options.position = 0; initials.dataCounter = 1; selection = {}; selected = []; styledSelectionsGlobal2 = []; (options.chapter > 0)?((options.paragraph !== -1)?(options.chapterParagraph !== -1 && options.chapterParagraph >= 0?displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: item.paragraphs.split(",").findIndex(paragraph => parseInt(paragraph) === parseInt(options.chapterParagraphs[options.chapterParagraph-1])), chapterParagraph: options.chapterParagraph-1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2'):handleSetCurrentChapter({direction: -1, chapter: options.chapter, startIndex: null, endIndex: null, start: null, end: null, viewTo: ''})):handleSetCurrentChapter({direction: -1, chapter: options.chapter, startIndex: null, endIndex: null, start: null, end: null, viewTo: ''})):null }}>
                  <View style={{flexDirection: 'row', marginHorizontal: 2}}>
                    <MaterialIcons 
                      name='navigate-before'
                      size={34} 
                      style={{color: colors.primary[9]}}
                    />
                    <Text style={{color: colors.primary[9], alignSelf: 'center'}}>PREV</Text>
                  </View>
                  </TouchableHighlight>
                  
                  {/* <TouchableHighlight onLongPress={(e)=>{handleCustomFontFamily('');}} onPress={(e)=>{ handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick(e, 'stop', '', initials.content); if(options.view.toLowerCase() === 'selected'){initials.loading = true}; options.position = 0; initials.dataCounter = 1; selection = {}; selected = []; styledSelectionsGlobal2 = []; (options.chapter !== -1)?((options.paragraph !== -1)?(options.chapterParagraph !== -1 && options.chapterParagraph <= options.chapterParagraphs.length?displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: item.paragraphs.split(",").findIndex(paragraph => parseInt(paragraph) === parseInt(options.chapterParagraphs[options.chapterParagraph+1])), chapterParagraph: options.chapterParagraph+1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2'):displayUri(item, items, {title: options.title, chapter: options.chapter+1, paragraph: -1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2')):(options.chapter < item.chapters.split(",").length-1?displayUri(item, items, {title: options.title, chapter: options.chapter+1, paragraph: options.paragraph, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2'):null)):options.chapter < item.chapters.split(",").length-1?options.chapter = options.chapter + 1:null }}> */}
                  <TouchableHighlight onLongPress={(e)=>{handleCustomFontFamily('');}} onPress={(e)=>{ handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); handleMediaClick(e, 'stop', '', initials.content); if(options.view.toLowerCase() === 'selected'){initials.loading = true}; options.position = 0; initials.dataCounter = 1; selection = {}; selected = []; styledSelectionsGlobal2 = []; (options.chapter !== -1)?((options.paragraph !== -1)?(options.chapterParagraph !== -1 && options.chapterParagraph <= options.chapterParagraphs.length?displayUri(item, items, {title: options.title, chapter: options.chapter, paragraph: item.paragraphs.split(",").findIndex(paragraph => parseInt(paragraph) === parseInt(options.chapterParagraphs[options.chapterParagraph+1])), chapterParagraph: options.chapterParagraph+1, chapterParagraphIndex: options.chapterParagraphIndex, mainposition: options.mainposition, position: 0, previousView: options.previousView, view: options.view, start: options.start, end: options.end, from: options.from}, options.mainposition, options.position, 'Display2'):handleSetCurrentChapter({direction: 1, chapter: options.chapter, startIndex: null, endIndex: null, start: null, end: null, viewTo: ''})):(options.chapter < item.chapters.split(",").length-1?handleSetCurrentChapter({direction: 1, chapter: options.chapter, startIndex: null, endIndex: null, start: null, end: null, viewTo: ''}):null)):options.chapter < item.chapters.split(",").length-1?handleSetCurrentChapter({direction: 1, chapter: options.chapter, startIndex: null, endIndex: null, start: null, end: null, viewTo: ''}):null }}>
                  <View style={{flexDirection: 'row', marginHorizontal: 2}}>
                    <Text style={{color: colors.primary[9], alignSelf: 'center'}}>NEXT</Text>
                    <MaterialIcons 
                      name='navigate-next'
                      size={34} 
                      style={{color: colors.primary[9]}}
                    />
                  </View>
                  </TouchableHighlight>
                  {/* <TouchableHighlight onLongPress={(e)=>setAddFont(!addFont)} onPress={(e)=>{handleMediaClick(e, 'stop', ''); (options.chapter > 0)?((options.paragraph !== -1)?(options.chapterParagraph !== -1 && options.chapterParagraph >= 0?displayUri(item, items, {chapter: options.chapter, paragraph: item.paragraphs.split(",").findIndex(paragraph => parseInt(paragraph) === parseInt(options.chapterParagraphs[options.chapterParagraph-1])), chapterParagraph: options.chapterParagraph-1}, options.mainposition, options.position, 'Display2'):displayUri(item, items, {chapter: options.chapter-1, paragraph: -1}, options.mainposition, options.position, 'Display2')):displayUri(item, items, {chapter: options.chapter-1, paragraph: -1}, options.mainposition, options.position, 'Display2')):null }}>
                  <MaterialIcons 
                    name='last-page'
                    size={34} 
                    style={{...globalStyles.appBarButton, color: colors.primary[9]}}
                  />
                  </TouchableHighlight> */}
                  {/* <TouchableHighlight onLongPress={(e)=>{displayContentChangeRedundantCheck = 0; handleCustomFontFamily();}} onPress={(e)=>{ console.log(formatTag(options.chapter, options.chapterParagraphs, options.chapterParagraphsTagLengths, options.chapterParagraphsNumbers, initials.content.toString(), '')); displayContentChangeRedundantCheck = 0; handleMediaClick(e, 'stop', ''); selected =[]; selection = {}, styledSelectionsGlobal2 = []; (options.chapter !== -1)?((options.paragraph !== -1)?(options.chapterParagraph !== -1 && options.chapterParagraph <= options.chapterParagraphs.length?displayUri(item, items, {chapter: options.chapter, paragraph: item.paragraphs.split(",").findIndex(paragraph => parseInt(paragraph) === parseInt(options.chapterParagraphs[options.chapterParagraph+1])), chapterParagraph: options.chapterParagraph+1}, options.mainposition, options.position, 'Display2'):displayUri(item, items, {chapter: options.chapter+1, paragraph: -1}, options.mainposition, options.position, 'Display2')):(options.chapter < item.chapters.split(",").length-1?displayUri(item, items, {chapter: options.chapter+1, paragraph: options.paragraph}, options.mainposition, options.position, 'Display2'):null)):options.chapter < item.chapters.split(",").length-1?options.chapter = options.chapter + 1:null }}>
                  <View style={{flexDirection: 'row', marginHorizontal: 2}}>
                    <MaterialIcons 
                      name='search'
                      size={34} 
                      style={{color: colors.primary[9]}}
                    />
                  </View>
                  </TouchableHighlight> */}
                </View>
                {/* <View style={{flex: 1, width: '100%', justifyContent: 'flex-end', alignSelf: 'flex-end'}}> */}
                  {/* <TouchableHighlight onLongPress={(e)=>{handleSetCurrentView(e)}} onPress={(e)=>{if(enableFormatting){if(scrollDirection==='end'){ref.current?.scrollToEnd(); setScrollDirection('top');}else{ if(useScrollView){ ref.current?.scrollTo({x: 0, y: 0, animated: true });}else{ref.current?.scrollToIndex({index: 0, animated: true});}; setScrollDirection('end');}}else{if(scrollDirection==='end'){ref2.current?.scrollToEnd(); setScrollDirection('top');}else{ref2.current?.scrollTo({x: 0, y: 0, animated: true}); setScrollDirection('end');}}}}>
                  <MaterialIcons 
                    name='swap-calls'
                    size={30} 
                    style={{display: !formatting?'flex':'none', borderWidth: 4, borderRadius: 20, borderColor: options.view.toLowerCase()==='matches'?colors.secondary[11]:options.view.toLowerCase()==='styled'?colors.primary[9]:options.view.toLowerCase()==='commented'?colors.decor[11]:colors.decor[0], color: colors.primary[9]}}
                  />
                  </TouchableHighlight> */}
                  <TouchableHighlight onPress={()=>{ handleStop({reason: '', what: 'ontextlayout', type: 'stop'}); setModalMode('view'); setModalOpen(!modalOpen); }} onLongPress={(e)=>{ selection = {}; selected = []; handleSetCurrentView(e); /*setUseScrollView(!useScrollView);*/ }} >
                  <MaterialIcons 
                    name='more-vert' 
                    size={30} 
                    style={{...globalStyles.appBarButton, display: !formatting?'flex':'flex', marginRight: 5, borderWidth: 3, borderRadius: 40, borderColor: options.view&&options.view.toLowerCase()==='matches'?colors.secondary[11]:options.view&&options.view.toLowerCase()==='styled'?colors.primary[9]:options.view&&options.view.toLowerCase()==='commented'?colors.decor[11]:colors.decor[0], color: colors.primary[9] }}
                  />
                  </TouchableHighlight>
                {/* </View> */}
              </View>
            </View>

            <View style={{display: enableFormatting&&formatting?'flex':'none'}}>
            
              <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between' }}>
                <TouchableOpacity onPress={()=>setFormattingType(!formattingType)}><MaterialIcons size={34} color='#999999' name = 'more-vert' /></TouchableOpacity>
                {formattingType?
                <ScrollView horizontal={true} >
                  <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between' }}>
                    {sObj.highlighters&&sObj.highlighters.length>0?sObj.highlighters.map((item, index) => (
                        <View key={index}>
                          {/* re check this out */}
                            <TouchableOpacity onPress={ (e)=>handleChipsArrayClick(item, {}) }>
                                <Text style={{...globalStyles.highlighters, fontSize: 24, paddingHorizontal: 4, backgroundColor: item.backgroundColor}}>{ (item.name) }</Text>
                            </TouchableOpacity>
                        </View>
                    )):null}
                  </View>
                </ScrollView>
                :
                <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', backgroundColor: colors.secondary[9], color: colors.primary[1] }}>
                  <View style={{ display: enableFormatting&&formatting?'flex':'none'}}>
                    <TouchableHighlight onPress={(e)=>{ if(formatting2){ setFormatting2(false); setFormatting(false); setFormatting1(false);}else{ if(!options.previousView) options.previousView = 'Styled'; let cur = options.view; options.view = options.previousView; /*setCurrentView(options.previousView);*/ setFormatting(false); setFormatting1(false); };} }>
                      <MaterialIcons 
                        name='backspace'
                        size={34} 
                        style={{...globalStyles.appBarButton4, marginLeft: 5, display: enableFormatting&&formatting?'flex':'none', color: colors.primary[9]}}
                      />
                    </TouchableHighlight>
                  </View>

                  <View style={{ display: enableFormatting&&formatting?'flex':'none', flexDirection: 'row', justifyContent: 'space-between'}}>  
                    <TouchableHighlight onPress={(e)=>handleClick('copy', handleClickOpen)} >
                      <MaterialIcons 
                        name='content-copy'
                        size={34} 
                        style={{...globalStyles.appBarButton4, color: colors.primary[9]}}
                      />
                    </TouchableHighlight>
                    <TouchableHighlight onPress={(e)=>handleClick('comment', handleClickOpen)}>
                      <MaterialIcons 
                        name='edit'
                        size={30} 
                        style={{...globalStyles.appBarButton4, color: colors.primary[9]}}
                      />
                    </TouchableHighlight>
                    <TouchableHighlight onPress={(e)=>{ handleClick('remove', handleClickOpen); } }>
                      <MaterialIcons 
                        name='remove-circle-outline'
                        size={30} 
                        style={{...globalStyles.appBarButton4, color: colors.primary[9]}}
                      />
                    </TouchableHighlight>
                  </View>

                </View>
                }
              </View>
            </View>

            {/* <View style={{flexWrap: 'wrap', backgroundColor: colors.secondary[9], width: '100%', borderTopWidth: 1, borderStyle: 'dashed'}}>
              <View style={{flexWrap: 'wrap'}}>
                <Text style={{fontSize: Dimensions.get('window').width < 412?18:24, textAlign: 'center'}}>{item.name} ({item.title})</Text>
                <Text style={{fontSize: Dimensions.get('window').width < 412?18:24, textAlign: 'center'}}>CHAPTER {options.chapter < item.chapters.split(',').length - 1?options.chapter + 1:options.chapter}</Text>
              </View>
            </View> */}
            <View style={{borderTopWidth: 1, borderStyle: 'dashed', flexWrap: 'wrap', backgroundColor: colors.secondary[9], width: '100%'}}>
              <View style={{flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center'}}>
                <Text style={{fontSize: Dimensions.get('window').width < 412?18:24}}>{item.name}</Text>
                <Text style={{fontSize: Dimensions.get('window').width < 412?18:24}}>{' - '+item.title}</Text>
                {/* <Text style={{fontSize: Dimensions.get('window').width < 412?18:24, justifyContent: 'center'}}> CHAPTER {options.chapter < item.chapters.split(',').length - 1?options.chapter + 1:options.chapter}</Text> */}
                <TouchableOpacity onLongPress={(e)=>{handleSettings(!initials.isContentPartial, 'isContentPartial');}}><Text style={{fontSize: Dimensions.get('window').width < 412?18:24, justifyContent: 'center'}}> CHAPTER {options.chapter < item.chapters.split(',').length - 1?options.chapter + 1:options.chapter}</Text></TouchableOpacity>
                
                {/* <TouchableOpacity onLongPress={(e)=>{initials.loading = true; options.view = 'Selected'; setCurrentView('Selected');}}><Text style={{fontSize: Dimensions.get('window').width < 412?18:24, justifyContent: 'center'}}> - CHAPTER {options.chapter < item.chapters.split(',').length - 1?options.chapter + 1:options.chapter}</Text></TouchableOpacity> */}
                {/* <Text style={{flex: 1, fontSize: 20}}>{item.date}</Text>
                <Text style={{flex: 1, fontSize: 20}}>{item.place}</Text>
                <Text style={{flex: 1, fontSize: 20}}>{item.duration}</Text> */}
              </View>
              {/* <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap', width: '100%', justifyContent: 'center'}}>
                <Text style={{fontSize: 24, width: '100%', justifyContent: 'center'}}>CHAPTER {options.chapter < item.chapters.split(',').length - 1?options.chapter + 1:options.chapter}</Text>
              </View> */}
            </View>

          </View>

          <View style={{ ...globalStyles.container, marginBottom: 4, marginTop: 0, fontSize: fs }}>
            {/* <View style={{ paddingHorizontal: 2, backgroundColor: colors.secondary[13], width: '100%', marginBottom: 0, marginTop: 0, fontSize: fs }}> */}
            {/* <View style={{ ...globalStyles.container, backgroundColor: '#e3e3e3', marginBottom: 30, marginTop: 0, fontSize: fs }}> */}
            
            <Modal visible={modalOpen} animationType='slide'>
              <View style={globalStyles.modalContent}>
                <MaterialIcons 
                  name='close'
                  size={24} 
                  style={{...globalStyles.modalToggle, ...globalStyles.modalClose}} 
                  onPress={() => setModalOpen(false)} 
                />
                <Highlighters handleStop={handleStop} handleDataCounter={handleDataCounter} handleSetCurrentPosition={handleSetCurrentPosition} handleSettings={handleSettings} handleCustomFontFamily={handleCustomFontFamily} handleCustomFontSize={handleCustomFontSize} handleSelection={handleSelection} handleSetModalOpen={handleSetModalOpen} modalMode={modalMode} modalOpen={modalOpen} setModalOpen={setModalOpen} highlighters={sObj.highlighters} handleSetHighlighters={handleSetHighlighters} matches={obj?obj.filter(s=>s.match!=='tag'):[]} handleMatches={handleMatches} styledSelections={initials.styledSelectionsGlobal?initials.styledSelectionsGlobal.filter(s=>s.type!=='tag'):[]} handleSetStyledSelections={handleSetStyledSelections} commentedSelections={initials.commentedSelectionsGlobal?initials.commentedSelectionsGlobal.filter(c=>c.type!=='tag'):[]} handleSetCommentedSelections={handleSetCommentedSelections} rangesMatched={rangesMatched} rangesStyled={rangesStyled} rangesCommented={rangesCommented} rangesMatched2={rangesMatched2} rangesStyled2={rangesStyled2} rangesCommented2={rangesCommented2} rangesDataPartial={rangesDataPartial} sObj={sObj} selectText={selectText} remote={remote} content={initials.content} displayUri={displayUri} item={item} items={items} options={options} initials={initials} handleSetGlobal={handleSetGlobal} appData={appData} appDataAsync={appDataAsync} fetchStyledSelectionsAsync={fetchStyledSelectionsAsync} fetchCommentedSelectionsAsync={fetchCommentedSelectionsAsync} />
                {/* {modalAction==='add'?<Create listItems={listItems} displayUri={displayUri} notes={notes} handleCreateMain={handleCreateMain}/>:<Notes notes={notes} handleDelete={handleDelete}/>} */}
              </View>
            </Modal>
            <Modal visible={promptVisible} animationType='slide'>
              <View style={globalStyles.modalContent}>
                <MaterialIcons 
                  name='close'
                  size={24} 
                  style={{...globalStyles.modalToggle, ...globalStyles.modalClose}} 
                  onPress={() => {setPromptText(''); setPromptVisible(false)}}
                />
                <TextInput
                  style={{...globalStyles.input, marginHorizontal: 4}}
                  placeholder='Comment'
                  onChangeText={(text)=>setPromptText(text)}
                  // onBlur={props.handleBlur('name')} 
                  value={promptText}
                />

                <TouchableOpacity
                  onPress={()=>{
                    setPromptVisible(false);
                    setPromptText('');
                    let comment = promptText;
                    if (comment != null && comment != '') {
                      // Alert.alert(comment);
                      handleChipsArrayClick({},{comment: comment});
                    };
                  }}>
                  <View style={{...globalStyles.submitButton, width: '25%', backgroundColor: colors.decor[4], zIndex: -1}}>
                    <Text style={{fontSize: 24, color: colors.primary[0]}}>Ok</Text>
                  </View>
                </TouchableOpacity>

              </View>
            </Modal>

            {/* <Text style={ {backgroundColor: '#e3e3e3', textAlign: 'center', position: 'fixed'} }>Exposition Of Damnable Heresies (EODH)</Text> */}
            <View style={{flex: 1}}>
              {/* { initials.content.toString()===''&&!initials.fontsLoaded?
                <ActivityIndicator animating = {loading} color = {colors.loading[0]} size = "large" style = {{...globalStyles.activityIndicator, marginTop: 20, alignSelf: 'center'}}/>
                :
                null
              } */}
              { initials.loading?
                <ActivityIndicator animating = {initials.loading} color = {colors.loading[0]} size = "large" style = {{...globalStyles.activityIndicator, marginTop: 20, alignSelf: 'center'}}/>
                :
                null
              }
              {enableFormatting?
              // <ScrollView ref={ref} onMomentumScrollBegin={() => alert("momentum begin")} onMomentumScrollEnd={() => alert("momentum end")} onScrollBeginDrag={() => alert("begin")} onScrollEndDrag={() => alert("end")} style={{ flex: 1, fontSize: fs, paddingHorizontal: 5 }} keyboardDismissMode='on-drag'>
              (initials.useScrollView?
              <ScrollView ref={ref} /*onScroll={(e)=>onScroll(e)} scrollEventThrottle={16}*/ /*onScrollBeginDrag={(e)=>onScrollBeginDrag(e)}*/ style={{flex: 1, fontSize: fs, paddingHorizontal: 5 }} keyboardDismissMode='on-drag'>
                {/* <FormattedText ranges={ [ {start: 0, end: 14, style: { backgroundColor: '#caa7a7', fontSize: fs }}, {start: 14, end: initials.content.toString().length, style: {fontSize: fs}, onPress: ()=>console.log('selectionText')} ] }></FormattedText> */}
                {/* <Text> */}
                  {/* <View {...panResponder.panHandlers} onLayout={(e)=>onLayoutMain(e)} style={{display: enableFormatting&&formatting?'flex':'none', position: 'relative', flex: 1, height: '100%', width: '100%', fontSize: fs}}> */}
                  {/* <Text>{"First line\u00A0\u00A0Second line"}</Text> */}
                  {/* {resultText = detailsOriginal&&detailsOriginal.split('\n').map((line, index) => {return line.trim() === '' ? '\u00A0' : line}).join('\n')}
                  <Text>
                    {resultText}
                  </Text> */}
                  {
                    options.view.toLowerCase()==='selected'?
                    <TouchableOpacity>
                    {/* // <ScrollView ref={refSelected2} style={{flex: 1, fontSize: fs}} keyboardDismissMode='on-drag'> */}
                    {
                      initials.loading?
                      <ActivityIndicator animating = {initials.loading} color = {colors.loading[0]} size = "large" style = {{...globalStyles.activityIndicator, marginTop: 20, alignSelf: 'center'}}/>
                      :
                      initials.isContentFlow?
                        (scrollToIndexCordSelected2.length > 0 && scrollToIndexCordSelected2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 1)?
                          initials.selectionCounter > 0?
                          <Text style={{fontSize: fs}}>
                          {SelectedComponents = RunViewComponents(initials.scrollViewData, 'Selected')}
                          </Text>
                          :
                          <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Selected', 'onTextLayout')}>
                          {SelectedComponents = RunViewComponents(initials.scrollViewData, 'Selected')}
                          </Text>
                        :
                        <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Selected', 'onTextLayout')}>
                        {SelectedComponents = RunViewComponents(initials.scrollViewData, 'Selected')}
                        </Text>
                      :
                        scrollToIndexCordSelected.length > 0?
                        <View style={{fontSize: fs}}>
                        {SelectedComponents = RunViewComponents(initials.scrollViewData, 'Selected')}
                        </View>
                        :
                        <View style={{fontSize: fs}}>
                        {SelectedComponents = RunViewComponents(initials.scrollViewData, 'Selected')}
                        </View>

                    }
                    {/* // </ScrollView> */}
                    </TouchableOpacity>
                    :
                    (
                      options.view.toLowerCase()==='matches'?
                      // <TouchableOpacity onPress={(e)=>handleTouchIndex(e)} onLongPress={()=>{ displayContentChangeRedundantCheck = 0; selection={}; setSelectionRangeLeft([0, 0]); setSelectionRange([0, 0]); setSelectionRangeRight([0, initials.content.toString().length]); setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
                      <TouchableOpacity /*onPress={(e)=>handleTouchIndex(e, {})}*/ onLongPress={()=>{ options.previousView = options.view; setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
                      {/* // <ScrollView ref={refMatches2} style={{flex: 1, fontSize: fs}} keyboardDismissMode='on-drag'> */}
                      {
                        initials.isContentFlow?
                          (scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 1)?
                            initials.selectionCounter > 0?
                            <Text style={{fontSize: fs}}>
                            {MatchesComponents = RunViewComponents(initials.scrollViewData, 'Matches')}
                            </Text>
                            :
                            <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Matches', 'onTextLayout')}>
                            {MatchesComponents = RunViewComponents(initials.scrollViewData, 'Matches')}
                            </Text>
                          :
                          <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Matches', 'onTextLayout')}>
                          {MatchesComponents = RunViewComponents(initials.scrollViewData, 'Matches')}
                          </Text>
                        :
                          scrollToIndexCordMatches.length > 0?
                          <View style={{fontSize: fs}}>
                          {MatchesComponents = RunViewComponents(initials.scrollViewData, 'Matches')}
                          </View>
                          :
                          <View style={{fontSize: fs}}>
                          {MatchesComponents = RunViewComponents(initials.scrollViewData, 'Matches')}
                          </View>
                      }
                      {/* // </ScrollView> */}
                      </TouchableOpacity>
                      :
                      (
                        options.view.toLowerCase()==='styled'?
                        // <TouchableOpacity onPress={(e)=>handleTouchIndex(e)} onLongPress={()=>{ displayContentChangeRedundantCheck = 0; selection={}; setSelectionRangeLeft([0, 0]); setSelectionRange([0, 0]); setSelectionRangeRight([0, initials.content.toString().length]); setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
                        <TouchableOpacity /*onPress={(e)=>handleTouchIndex(e, {})}*/ onLongPress={()=>{ options.previousView = options.view; setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
                        {/* // <ScrollView ref={refStyled2} style={{flex: 1, fontSize: fs}} keyboardDismissMode='on-drag'> */}
                        {
                          initials.isContentFlow?
                            (scrollToIndexCordStyled2.length > 0 && scrollToIndexCordStyled2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 1)?
                              initials.selectionCounter > 0?
                              <Text style={{fontSize: fs}}>
                              {StyledComponents = RunViewComponents(initials.scrollViewData, 'Styled')}
                              </Text>
                              :
                              <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Styled', 'onTextLayout')}>
                              {StyledComponents = RunViewComponents(initials.scrollViewData, 'Styled')}
                              </Text>
                            :
                            <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Styled', 'onTextLayout')}>
                            {StyledComponents = RunViewComponents(initials.scrollViewData, 'Styled')}
                            </Text>
                          :
                            scrollToIndexCordStyled.length > 0?
                            <View style={{fontSize: fs}}>
                            {StyledComponents = RunViewComponents(initials.scrollViewData, 'Styled')}
                            </View>
                            :
                            <View style={{fontSize: fs}}>
                            {StyledComponents = RunViewComponents(initials.scrollViewData, 'Styled')}
                            </View>
                        }
                        {/* // </ScrollView> */}
                        </TouchableOpacity>
                        :
                        (
                          options.view.toLowerCase()==='commented'?
                          // <TouchableOpacity onPress={(e)=>handleTouchIndex(e)} onLongPress={()=>{ displayContentChangeRedundantCheck = 0; selection={}; setSelectionRangeLeft([0, 0]); setSelectionRange([0, 0]); setSelectionRangeRight([0, initials.content.toString().length]); setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected');}}>
                          <TouchableOpacity /*onPress={(e)=>handleTouchIndex(e, {})}*/ onLongPress={()=>{ options.previousView = options.view; setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected');}} >
                          {/* // <ScrollView ref={refCommented2} style={{flex: 1, fontSize: fs}} keyboardDismissMode='on-drag'> */}
                          {
                            initials.isContentFlow?
                              (scrollToIndexCordCommented2.length > 0 && scrollToIndexCordCommented2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 1)?
                              initials.selectionCounter > 0?
                                <Text style={{fontSize: fs}}>
                                {CommentedComponents = RunViewComponents(initials.scrollViewData, 'Commented')}
                                </Text>
                                :
                                <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Commented', 'onTextLayout')}>
                                {CommentedComponents = RunViewComponents(initials.scrollViewData, 'Commented')}
                                </Text>
                              :
                              <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Commented', 'onTextLayout')}>
                              {CommentedComponents = RunViewComponents(initials.scrollViewData, 'Commented')}
                              </Text>
                            :
                              scrollToIndexCordCommented.length > 0?
                              <View style={{fontSize: fs}}>
                              {CommentedComponents = RunViewComponents(initials.scrollViewData, 'Commented')}
                              </View>
                              :
                              <View style={{fontSize: fs}}>
                              {CommentedComponents = RunViewComponents(initials.scrollViewData, 'Commented')}
                              </View>
                          }
                          {/* // </ScrollView> */}
                          </TouchableOpacity>
                          :
                          null
                        )
                      )
                    )
                  }
                  
                {/* </Text> */}
                {/* {initials.isContentPartial?
                  <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1}}>
                    {!initials.isContentPartialIncrement?
                    <TouchableOpacity onPress={(e) => handleDataCounter({direction: -1})}>
                      <Text style={{fontSize: 16, color: nonTagColor}}>{'<<'} Prev Paragraph</Text>
                    </TouchableOpacity>
                    :null
                    }
                    <TouchableOpacity onPress={(e) => handleDataCounter({direction: 1})}>
                      <Text style={{fontSize: 16, color: nonTagColor}}>Next Paragraph {'>>'}</Text>
                    </TouchableOpacity>
                  </View>
                  :null
                } */}
                <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap'}}>{initials.characterCheck?AllChars.map((char, index)=><Text key={index} onLayout={(e)=>onLayout(e, index, char)} style={{ fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: 0===1?colors.secondary[13]:colors.secondary[13], backgroundColor: null, borderBottomWidth: null, borderBottomStyle: null, textDecorationLine: null, textDecorationColor: null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }}>{char}</Text>):null}</View>
                {/* <View style={{display: characterCheck?'flex':'none', flexDirection: 'row', flexWrap: 'wrap'}}>{AllChars.map((char, index)=><Text key={index} onLayout={(e)=>onLayout(e, index, char)} style={{ fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: 0===1?colors.secondary[13]:null, backgroundColor: null, borderBottomWidth: null, borderBottomStyle: null, textDecorationLine: null, textDecorationColor: null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }}>{char}</Text>)}</View> */}
                {/* <View style={{display: characterCheck?'flex':'none', alignSelf: 'flex-start'}}><Text onLayout={(e)=>onLayout(e)} style={{ fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: colors.secondary[13], backgroundColor: null, borderBottomWidth: null, borderBottomStyle: null, textDecorationLine: null, textDecorationColor: null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }}>a</Text></View> */}
              </ScrollView>
              :
              <TouchableOpacity /*onPress={(e)=>handleTouchIndex(e, {})}*/ onLongPress={()=>{ options.previousView = options.view; setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
              <FlatList
                ref={refFlatList}
                style={{ flex: 1, fontSize: fs, paddingHorizontal: 5 }}
                ListHeaderComponent={initials.loading?<ActivityIndicator animating = {initials.loading} color = {colors.loading[0]} size = "large" style = {{...globalStyles.activityIndicator, marginTop: 20, alignSelf: 'center'}}/>:<Text>HEADER</Text>}
                ListFooterComponent={initials.loading?<ActivityIndicator animating = {initials.loading} color = {colors.loading[0]} size = "large" style = {{...globalStyles.activityIndicator, marginTop: 20, alignSelf: 'center'}}/>:<Text>FOOTER</Text>}
                
                keyExtractor={item => options.view + options.chapter + initials.dataCounter + item.start + item.end}
                // keyExtractor={item => options.view + options.chapter + initials.dataCounter}
                //   getItemLayout={{ length: 50, offset: offset * index, index }}
                initialScrollIndex={0}
                initialNumToRender={2}
                onEndReached={(value)=>handleDataCounter(value)}
                onEndReachedThreshold={0.7}
                data={initials.flatListData}
                // data={enableFormatting&&options.view.toLowerCase()==='selected'?rangesSelected2.filter(v=>v.type==='tag'):(obj&&obj.length>0&&options.view.toLowerCase()==='matches'?rangesMatched2:(options.view.toLowerCase()!=='commented'?rangesStyled2.filter(v=>v.type==='tag'):rangesCommented2.filter(v=>v.type==='tag')))}
                // data={enableFormatting&&options.view.toLowerCase()==='selected'?[rangesSelected2.filter(v=>v.type==='tag')[0]]:(obj&&obj.length>0&&options.view.toLowerCase()==='matches'?[rangesMatched2[0]]:(options.view.toLowerCase()!=='commented'?[rangesStyled2.filter(v=>v.type==='tag')[0]]:[rangesCommented2.filter(v=>v.type==='tag')[0]]))}
                // data={enableFormatting&&formatting&&formatting1?rangesSelected2.filter(v=>v.type==='tag'):(obj&&obj.length>0&&options.view==='Matches'?rangesMatched2:(options.view!=='Commented'?rangesStyled2.filter(v=>v.type==='tag'):rangesCommented2.filter(v=>v.type==='tag')))}
                // data={enableFormatting&&formatting&&formatting1?rangesSelected2.filter(v=>v.type!=='nongap'):(obj&&obj.length>0&&options.view==='Matches'?rangesMatched2.filter(v=>v.type!=='nongap'):(options.view!=='Commented'?rangesStyled2.filter(v=>v.type!=='nongap'):rangesCommented2.filter(v=>v.type!=='nongap')))}
                renderItem={({ item, index}) => {
                  keyText = options.view + options.chapter + initials.dataCounter + index;
                  // return (
                  //   <Text key={keyText}>
                  //     {initials.isContentFlow?
                  //     <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, item, options.view, 'onTextLayout')}>
                  //       <Text style={{...item.style, display: 'flex', flexDirection: 'row', flexWrap: 'wrap'}} onPress={item.onPress?item.onPress:null}>{item.component1}</Text>
                  //       <Text style={{...item.style2, display: 'flex', flexDirection: 'row', flexWrap: 'wrap'}} onPress={item.onPress?item.onPress:null}>{item.component3}</Text>
                  //     </Text>
                  //     :
                  //     <View style={{fontSize: fs}}>
                  //       <Text style={{...item.style, display: 'flex', flexDirection: 'row', flexWrap: 'wrap'}} onPress={item.onPress?item.onPress:null}>{item.component1}</Text>
                  //       <Text style={{...item.style2, display: 'flex', flexDirection: 'row', flexWrap: 'wrap'}} onPress={item.onPress?item.onPress:null}>{item.component3}</Text>
                  //     </View>
                  //     }
                  //   </Text>
                  // )
                  return (
                    <Text key={keyText} style={{fontSize: fs}}>
                      {
                        options.view.toLowerCase()==='selected'?
                        <TouchableOpacity>
                        {/* // <ScrollView ref={refSelected2} style={{flex: 1, fontSize: fs}} keyboardDismissMode='on-drag'> */}
                        {
                          initials.loading?
                          <ActivityIndicator animating = {initials.loading} color = {colors.loading[0]} size = "large" style = {{...globalStyles.activityIndicator, marginTop: 20, alignSelf: 'center'}}/>
                          :
                          initials.isContentFlow?
                            (scrollToIndexCordSelected2.length > 0 && scrollToIndexCordSelected2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0)?
                            <Text style={{fontSize: fs}}>
                            {SelectedComponents = RunViewComponents(item, 'Selected')}
                            </Text>
                            :
                            <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, item, 'Selected', 'onTextLayout')}>
                            {SelectedComponents = RunViewComponents(item, 'Selected')}
                            </Text>
                          :
                            scrollToIndexCordSelected.length > 0?
                            <View style={{fontSize: fs}}>
                            {SelectedComponents = RunViewComponents(item, 'Selected')}
                            </View>
                            :
                            <View style={{fontSize: fs}}>
                            {SelectedComponents = RunViewComponents(item, 'Selected')}
                            </View>

                        }
                        {/* // </ScrollView> */}
                        </TouchableOpacity>
                        :
                        (
                          options.view.toLowerCase()==='matches'?
                          // <TouchableOpacity onPress={(e)=>handleTouchIndex(e)} onLongPress={()=>{ displayContentChangeRedundantCheck = 0; selection={}; setSelectionRangeLeft([0, 0]); setSelectionRange([0, 0]); setSelectionRangeRight([0, initials.content.toString().length]); setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
                          <TouchableOpacity /*onPress={(e)=>handleTouchIndex(e, {})}*/ onLongPress={()=>{ options.previousView = options.view; setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
                          {/* // <ScrollView ref={refMatches2} style={{flex: 1, fontSize: fs}} keyboardDismissMode='on-drag'> */}
                          {
                            initials.isContentFlow?
                              (scrollToIndexCordMatches2.length > 0 && scrollToIndexCordMatches2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0)?
                              <Text style={{fontSize: fs}}>
                              {MatchesComponents = RunViewComponents(item, 'Matches')}
                              </Text>
                              :
                              <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, item, 'Matches', 'onTextLayout')}>
                              {MatchesComponents = RunViewComponents(item, 'Matches')}
                              </Text>
                            :
                              scrollToIndexCordMatches.length > 0?
                              <View style={{fontSize: fs}}>
                              {MatchesComponents = RunViewComponents(item, 'Matches')}
                              </View>
                              :
                              <View style={{fontSize: fs}}>
                              {MatchesComponents = RunViewComponents(item, 'Matches')}
                              </View>
                          }
                          {/* // </ScrollView> */}
                          </TouchableOpacity>
                          :
                          (
                            options.view.toLowerCase()==='styled'?
                            // <TouchableOpacity onPress={(e)=>handleTouchIndex(e)} onLongPress={()=>{ displayContentChangeRedundantCheck = 0; selection={}; setSelectionRangeLeft([0, 0]); setSelectionRange([0, 0]); setSelectionRangeRight([0, initials.content.toString().length]); setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
                            <TouchableOpacity /*onPress={(e)=>handleTouchIndex(e, {})}*/ onLongPress={()=>{ options.previousView = options.view; setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected'); }}>
                            {/* // <ScrollView ref={refStyled2} style={{flex: 1, fontSize: fs}} keyboardDismissMode='on-drag'> */}
                            {
                              initials.isContentFlow?
                                (scrollToIndexCordStyled2.length > 0 && scrollToIndexCordStyled2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0)?
                                  StyledComponents.length> 0 ?
                                  <Text style={{fontSize: fs}}>
                                  {StyledComponents = RunViewComponents(item, 'Styled')}
                                  </Text>
                                  :
                                  <Text style={{fontSize: fs}}>
                                  {StyledComponents = RunViewComponents(item, 'Styled')}
                                  </Text>
                                :
                                <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, item, 'Styled', 'onTextLayout')}>
                                {StyledComponents = RunViewComponents(item, 'Styled')}
                                </Text>
                              :
                                scrollToIndexCordStyled.length > 0?
                                <View style={{fontSize: fs}}>
                                {StyledComponents = RunViewComponents(item, 'Styled')}
                                </View>
                                :
                                <View style={{fontSize: fs}}>
                                {StyledComponents = RunViewComponents(item, 'Styled')}
                                </View>
                            }
                            {/* // </ScrollView> */}
                            </TouchableOpacity>
                            :
                            (
                              options.view.toLowerCase()==='commented'?
                              // <TouchableOpacity onPress={(e)=>handleTouchIndex(e)} onLongPress={()=>{ displayContentChangeRedundantCheck = 0; selection={}; setSelectionRangeLeft([0, 0]); setSelectionRange([0, 0]); setSelectionRangeRight([0, initials.content.toString().length]); setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected');}}>
                              <TouchableOpacity /*onPress={(e)=>handleTouchIndex(e, {})}*/ onLongPress={()=>{ options.previousView = options.view; setFormatting(true); setFormatting1(true); options.view='Selected'; setCurrentView('Selected');}} >
                              {/* // <ScrollView ref={refCommented2} style={{flex: 1, fontSize: fs}} keyboardDismissMode='on-drag'> */}
                              {
                                initials.isContentFlow?
                                  (scrollToIndexCordCommented2.length > 0 && scrollToIndexCordCommented2.filter(v=>v.y !== 0 && v.id === item.id && v.category === item.category && v.chapter === options.chapter && v.dataCounter === initials.dataCounter).length > 0)?
                                  <Text style={{fontSize: fs}}>
                                  {CommentedComponents = RunViewComponents(rangesCommented2, 'Commented')}
                                  </Text>
                                  :
                                  <Text style={{fontSize: fs}} onTextLayout={e=>onTextLayout(e, initials.scrollViewData, 'Commented', 'onTextLayout')}>
                                  {CommentedComponents = RunViewComponents(rangesCommented2, 'Commented')}
                                  </Text>
                                :
                                  scrollToIndexCordCommented.length > 0?
                                  <View style={{fontSize: fs}}>
                                  {CommentedComponents = RunViewComponents(rangesCommented2, 'Commented')}
                                  </View>
                                  :
                                  <View style={{fontSize: fs}}>
                                  {CommentedComponents = RunViewComponents(rangesCommented2, 'Commented')}
                                  </View>
                              }
                              {/* // </ScrollView> */}
                              </TouchableOpacity>
                              :
                              null
                            )
                          )
                        )
                      }
                    </Text>
                  )
                  // return (
                  //   <Text key={keyText} style={{...item.style, display: 'flex', flexDirection: 'row', flexWrap: 'wrap'}} onPress={item.onPress?item.onPress:null}>{item.sentence2}</Text>
                  // )
                  // return (
                  //   <Text key={keyText} style={{...item.style, display: 'flex', flexDirection: 'row', flexWrap: 'wrap'}} onPress={item.onPress?item.onPress:null}>{initials.content.toString().slice(item.start,item.end)}</Text>
                  // )
                }}
                
              />
              </TouchableOpacity>
              )
              :
              // <ScrollViewIndicator indStyle={{backgroundColor: '#008000', width: 10}}>
              <ScrollView ref={ref2} style={{ fontSize: fs, paddingHorizontal: 5 }} keyboardDismissMode='on-drag'>
                <Text onLayout={(e)=>onLayoutMain(e)} style={{flex: 1, height: '100%', fontSize: fs}}>
                <TextHOC>
                <FormattedText ranges={ rangesMatched2 }>
                  {initials.content.toString()}
                </FormattedText>
                </TextHOC>
                </Text>

                {/* <View style={{display: characterCheck?'flex':'none', alignSelf: 'flex-start'}}><Text onLayout={(e)=>onLayout(e)} style={{fontSize: fs, color: colors.secondary[13]}}>a</Text></View> */}
                <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap'}}>{characterCheck?AllChars.map((char, index)=><Text key={index} onLayout={(e)=>onLayout(e, index, char)} style={{ fontFamily: customFontFamily, fontWeight: fw, marginTop: marginV, color: 0===1?colors.secondary[13]:null, backgroundColor: null, borderBottomWidth: null, borderBottomStyle: null, textDecorationLine: null, textDecorationColor: null, fontSize: fs, lineHeight: lineHeight, letterSpacing: letterSpacing }}>{char}</Text>):null}</View>
                
              </ScrollView>
              
              }
            </View>
            {initials.isContentPartial?
              <View style={{flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1}}>
                {!initials.isContentPartialIncrement?
                <TouchableOpacity onPress={(e) => {options.position = 0; handleDataCounter({direction: -1});}}>
                  <Text style={{fontSize: 16, color: nonTagColor}}>{'<<'} Prev Paragraph</Text>
                </TouchableOpacity>
                :null
                }
                <TouchableOpacity onPress={(e) => {options.position = 0; handleDataCounter({direction: 1});}}>
                  <Text style={{fontSize: 16, color: nonTagColor}}>Next Paragraph {'>>'}</Text>
                </TouchableOpacity>
              </View>
              :null
            }
            <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'center', borderTopWidth: 1}}>
              <View style={{display: 'flex', justifyContent: 'center'}}>
                <Text style={{display: 'flex', alignSelf: 'center', fontSize: 16}}>Bethel (The House of God)</Text>
                <Text style={{display: 'flex', alignSelf: 'center', fontSize: 16}}>Trinidad, West Indies</Text>
                {/* <Text style={{display: 'flex', alignSelf: 'center', fontSize: 16}}>Pastor Dalton Bruce</Text> */}
              </View>
            </View>
          </View>
          <MediaControlCard refReference={refDisplay} content={initials.content} initials={initials} handleSetGlobal={handleSetGlobal} handleReset={handleReset} handleMediaClick={handleMediaClick} getUserSelectedText={getUserSelectedText} getUserSelectedRange={getUserSelectedRange} getNodeWithSelection={getNodeWithSelection} styleSelected={styleSelected} appData={appData} appDataAsync={appDataAsync} />
        </View>
      )
  }
  return (
    retVal()
  )
}
// export default Display2
export default React.memo(Display2)

// const styles = StyleSheet.create({
//   menuContainer: {
//     flex: 1,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   menuProvider: {
//     flex: 1,
//     // position: "relative",
//     backgroundColor: "#8d7c7c",
//     justifyContent: "center",
//     alignItems: "center",
//     width: 30,
//     paddingBottom: 100,
//     flexDirection: "row",
//   },
//   row:{
//     flexDirection: 'row',
//     justifyContent:'space-between',
//     height:56,
//     paddingLeft:25,
//     paddingRight:18,
//     alignItems:'center',
//     borderRightWidth: 1,
//     borderTopColor: '#dddddd'
//     // backgroundColor: '#caa7a7',
//     // backgroundColor: '#c0c0c0',
//   },
//   rowHead:{
//     flexDirection: 'row',
//     justifyContent:'space-between',
//     alignItems:'center',
//     margin: 2,
//     borderWidth: 1,

//     borderRadius: 6,
//     elevation: 3,
//     backgroundColor: '#fff',
//     shadowOffset: { width: 1, height: 1 },
//     shadowColor: '#333',
//     shadowOpacity: 0.3,
//     shadowRadius: 2,
//   },
//   columnHead:{
//     flexDirection: 'column',
//     justifyContent:'space-between',
//     alignItems:'center',
//     margin: 2,
//     borderWidth: 1,

//     borderRadius: 6,
//     elevation: 3,
//     backgroundColor: '#fff',
//     shadowOffset: { width: 1, height: 1 },
//     shadowColor: '#333',
//     shadowOpacity: 0.3,
//     shadowRadius: 2,
//   },
// });