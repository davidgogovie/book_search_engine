import React, { useEffect, useState, Component } from 'react'
import { ActivityIndicator, StyleSheet, View, Text, TextInput, ScrollView, Button, CheckBox, TouchableOpacity, TouchableHighlight, FlatList, Modal,
    TouchableWithoutFeedback, Dimensions, useWindowDimensions, LayoutAnimation, Platform, Keyboard, NativeModules } from 'react-native';
import { globalStyles } from '../styles/global';
import { colors } from '../styles/colors';
import { MaterialIcons } from '@expo/vector-icons';
// import { Avatar } from '@rneui/themed';
// import { Avatar } from 'react-native-elements';
import Avatar from 'react-native-user-avatar';
// import Search from 'react-native-search-box';
import BouncyCheckbox from "react-native-bouncy-checkbox";
// import nodejs from 'nodejs-mobile-react-native';
// import AndroidShell from '@flyskywhy/react-native-android-shell'
import { useFonts } from "expo-font";
import { Quicksand_300Light } from "@expo-google-fonts/quicksand";
import { Raleway_200ExtraLight } from "@expo-google-fonts/raleway";
import { Caladea_400Regular } from "@expo-google-fonts/caladea";
import { BubblerOne_400Regular } from "@expo-google-fonts/bubbler-one";
import { FiraSans_400Regular } from "@expo-google-fonts/fira-sans";

import Range from '../components/Range';
import Accordian from '../components/Accordian';
import Notes from './Notes'
import Create from './Create'
import Users from './Users'
import Login from './Login'
import About from './About'
import SearchType from './SearchType'
import Settings from './Settings'
import Display2 from './Display2'
import env from '../env'
// import AsyncStorage from '@react-native-async-storage/async-storage';
import schema from '../data/schema.json';
import data from '../data/db.json';

import * as SQLite from 'expo-sqlite';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
// import { TabView, SceneMap } from 'react-native-tab-view';

// const drawerWidth = 480
const drawerWidth = 400
let refreshCount = 0;
// let displayContentChange = 0;
let params = {};
let initials = {
  dataLoad: -1,//-1 means not loaded, 0 means freshly first load, 1 means altered refresh load
  term: '',
  term2: '',
  categories: [],
  notes: [],
  notesAll: [],
  users: [],
  login: [],
  matches: [],
  showMainAppToolBar: 'main', showSideDrawer: 'permanent', drawerWidth: 400, displayContentChange: 0, displayChapterChange: 0,
  // global: { showMainAppToolBar: 'main', showSideDrawer: 'permanent', drawerWidth: 400, displayContentChange: 0 },
  content: '',
  searchOffset: {show: false, value: '2'},
  searchType: 'noexact',
  enableFormatting: true,
  searchTermP: [],
  expandedValues: [false, false, false, false],
  expandedValues2: [[], [], true, true, []],
  remote: (Platform && Platform.OS && Platform.OS === 'web')?true:false,
  media: {voice: 0, pitch: 0.5, rate: 0.8},
  addFont: false,
  fontsLoaded: false,
  customFontFamilies: ['Quicksand_300Light', 'Cambria', 'Raleway_200ExtraLight', 'BubblerOne_400Regular', 'Caladea_400Regular', 'FiraSans_400Regular', 'Sniglet', 'PlaypenSans'],
  customFontFamily: 'Quicksand_300Light',
  fs: 24,
  fsBig: 24,
  fsBigger: 24,
  customFontSize: 24,
  fsTag: 24,//48
  fsTag2: 24,//48
  displayViews: ['Matches', 'Styled', 'Commented', 'Selected'],
  ref: React.createRef(),
  // pagePattern: /\[page(\d+|x)\]/g,
  // chapterPattern: /\[c(\d+|x)\]/g,
  // paragraphPattern: /\[p(\d+|x)\]/g,
  pagePattern: /<page(\d+|x)>/g,
  chapterPattern: /<c(\d+|x)>/g,
  paragraphPattern: /<p(\d+|x)>/g,
  deviceWidth: Dimensions.get('window').width,
  deviceHeight: Dimensions.get('window').height,
  refreshCount: 1,
  ScrollViewCurrentOffset: 0,
  sentenceToUse: 1,//1,2,3,4
  useScrollView: true,
  options: {},
  dataCounter: 1,
  dataCounterSame: 1,
  dataCounterPrevious: 1,
  flatListData: [],
  scrollViewData: [],
  flatListDataAll: [],
  scrollViewDataAll: [],
  useSelectionForAll: true,
  characterCheck: true,
  isContentFlow: true,//true
  isContentPartial: true,
  isContentPartialIncrement: false,
  isStyledTags: false,
  measured: false,//specifically for View Compoent Layout scrollToIndexCordSelected, scrollToIndexCordMatches, scrollToIndexCordStyled, scrollToIndexCordCommented
  selectedMeasuredCounter: 0,
  matchesMeasuredCounter: 0,
  styledMeasuredCounter: 0,
  commentedMeasuredCounter: 0,
  measuredChar: false,
  measuredLine: false,
  // useMeasuredLine: false,
  useLineByLine: false,
  loading: true,
  freshDisplay: -1,
  correction: [],//{id, chapter, previousChapter, type, by, reason}
  fresh: {counter: 0, content: [], styledSelections: [], commentedSelections: [], textToSpeech: [], highlighters: [], availableVoices: [], indexCord: []},
  asyncFuncResult: [
    {name: "reset", output: {state: "", result: "", others: "", callbacks: []}}
  ],
  styledSelectionsGlobal: [],
  commentedSelectionsGlobal: [],
  selectedSelectionsGlobal: [],
  styledSelectionsGlobalAll: [],
  commentedSelectionsGlobalAll: [],
  selectedSelectionsGlobalAll: [],
  textToSpeechGlobal: [],
  selectionCounter: -1,
  onTextLayoutCounter: -1,
  selectedFresh: [],
  rangesSelected2: [],
  rangesMatched2: [],
  rangesStyled2: [],
  rangesCommented2: [],
  isBack: false,
  useIsBack: false,
  selectTextResultShouldRun: false,
  selectTextEffectCounter: -1,
  selectText: {reason: '', from: ''},
  doScroll: {reason: '', from: ''},
  RunViewComponents: [],
  page: 'Search2',
  from: 'Search',
  scrollToIndexCordSelected2: [],
  scrollToIndexCordMatches2: [],
  scrollToIndexCordStyled2: [],
  scrollToIndexCordCommented2: [],
  arr: [],
  ranges2: [],
  // global: [],
  // loading: {
  //   categories: true,
  //   notes: true,
  //   notesAll: true
  // }
};

let referenceSearch = (element) => {
  // element.innerText="gogovie";
  // console.log(element);
  initials.ref = element;
  // alert('0 in referenceSearch function');
};
let listItems = [];
let refElement;
let refSearch;

// initials.global = initials;
let global = initials;

// let db = SQLite.openDatabase('example.db');
let db;

const exportDb = async () => {
  if(Platform.OS === "android"){
    const permissions = await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
    if(permissions.granted){
      // alert(permissions.directoryUri.toString() + ' $$ ' + FileSystem.documentDirectory.toString());
      const base64 = await FileSystem.readAsStringAsync(FileSystem.documentDirectory + 'SQLite/example.db', {encoding: FileSystem.EncodingType.Base64})
      
      // // method 1
      // await FileSystem.deleteAsync(permissions.directoryUri.toString() + '/Download/eodh-database/example.db')
      // .then(async (uri) => {
      //   alert('deleteAsync: ' + uri);
      //   // await FileSystem.makeDirectoryAsync(permissions.directoryUri.toString() + '/Download/eodh-database');
      //   await FileSystem.StorageAccessFramework.createFileAsync(permissions.directoryUri.toString() + '', 'example.db', 'application/octet-stream')
      //   .then(async (uri) => {alert('createFileAsync: ' + uri); await FileSystem.writeAsStringAsync(uri, base64, {encoding: FileSystem.EncodingType.Base64})})
      //   .catch((e) => alert(e))
      // })
      // .catch(async (e) => {
      //   alert(e);
      //   await FileSystem.StorageAccessFramework.createFileAsync(permissions.directoryUri.toString() + '', 'example.db', 'application/octet-stream')
      //   .then(async (uri) => {alert('createFileAsync: ' + uri); await FileSystem.writeAsStringAsync(uri, base64, {encoding: FileSystem.EncodingType.Base64})})
      //   .catch((e) => alert(e))
      // })

      // method 2
      await FileSystem.StorageAccessFramework.createFileAsync(permissions.directoryUri.toString() + '', 'example.db', 'application/octet-stream')
      .then(async (uri) => {alert(uri); await FileSystem.writeAsStringAsync(uri, base64, {encoding: FileSystem.EncodingType.Base64})})
      .catch((e) => alert(e))

      // // method 3
      // await FileSystem.StorageAccessFramework.createFileAsync(FileSystem.documentDirectory.toString(), 'example.db', 'application/octet-stream')
      // .then(async (uri) => {alert(uri); await FileSystem.writeAsStringAsync(uri, base64, {encoding: FileSystem.EncodingType.Base64})})
      // .catch((e) => alert(e))//not working. uri is not a storage access framework
    }else{
      alert("Permission not granted");
    }
  }else{
    await Sharing.shareAsync(FileSystem.documentDirectory + 'SQLite/example.db');
  }
}
const importDb = async () => {
  // alert('importDb called');
  let result = await DocumentPicker.getDocumentAsync({copyToCacheDirectory: true});
  if(result.type ==='success'){
    if(!(await FileSystem.getInfoAsync(FileSystem.documentDirectory + 'SQLite')).exists){
      await FileSystem.makeDirectoryAsync(FileSystem.documentDirectory + 'SQLite');
    }
    const base64 = await FileSystem.readAsStringAsync(result.uri, {encoding: FileSystem.EncodingType.Base64});
    await FileSystem.writeAsStringAsync(FileSystem.documentDirectory + 'SQLite/example.db', base64, {encoding: FileSystem.EncodingType.Base64});
    // alert(result.uri.toString() + ' ** ' + FileSystem.documentDirectory.toString());
    if(Platform.OS.toString() !== "web"){
      await db.closeAsync();
      db = SQLite.openDatabase('example.db');
      initials.refreshCount = initials.refreshCount + 1;//fetch fresh
    }
  }else{
    alert("DocumentPicker not successful");
  }
}

let table_columns;
let tables;

const databaseCreate = () => {
  // let db = SQLite.openDatabase('eodh-db.db');
  // const [db, setDb] = useState(SQLite.openDatabase('eodh-db.db'));
  // db.transaction(tx => {
  //   tx.executeSql('CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, level TEXT, description TEXT)')
  // });
  // db.transaction(tx => {
  //   tx.executeSql('INSERT INTO categories (name, level, description) values (?, ?, ?)', ['books', '1', 'books'], (txObj, resultSet)=>{alert(resultSet.insertId)}, (txObj, error)=>{alert(error)})
  // });
  // db.transaction(tx => {
  //   tx.executeSql('UPDATE categories SET name = ? WHERE id = ?', ['Books', 1], (txObj, resultSet)=>{if(resultSet.rowsAffected>0) alert('updated')}, (txObj, error)=>{alert(error)})
  // });
  // db.transaction(tx => {
  //   tx.executeSql('SELECT * FROM notes', null, (txObj, resultSet)=>{alert(JSON.stringify(resultSet.rows._array))}, (txObj, error)=>{alert(error)})
  // });
  // db.transaction(tx => {
  //   tx.executeSql('DELETE FROM categories WHERE id = ?', [1], (txObj, resultSet)=>{if(resultSet.rowsAffected>0) alert('deleted')}, (txObj, error)=>{alert(error)})
  // });


  // db.transaction(tx => {
  //   tx.executeSql(`DROP TABLE categories`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`DROP TABLE notes`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`DROP TABLE highlighters`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`DROP TABLE styledselections`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`DROP TABLE commentedselections`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`DROP TABLE texttospeech`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`DROP TABLE searchterms`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`DROP TABLE indexcord`)
  // });

  // db.transaction(tx => {
  //   tx.executeSql(`CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, level TEXT, description TEXT)`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY AUTOINCREMENT, episode TEXT, name TEXT, title TEXT, details TEXT, date TEXT, place TEXT, duration TEXT)`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`CREATE TABLE IF NOT EXISTS highlighters (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, backgroundColor TEXT, color TEXT, fontSize TEXT, fontStyle TEXT, fontFamily TEXT, textDecoration TEXT, textTransform TEXT, comment TEXT, show TEXT)`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`CREATE TABLE IF NOT EXISTS styledselections (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, start INTEGER, end INTEGER, highlighter TEXT)`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`CREATE TABLE IF NOT EXISTS commentedselections (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, start INTEGER, end INTEGER, comment TEXT)`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`CREATE TABLE IF NOT EXISTS texttospeech (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, start INTEGER, end INTEGER, content TEXT)`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`CREATE TABLE IF NOT EXISTS searchterms (id INTEGER PRIMARY KEY AUTOINCREMENT, searches TEXT)`)
  // });
  // db.transaction(tx => {
  //   tx.executeSql(`CREATE TABLE IF NOT EXISTS indexcord (id INTEGER PRIMARY KEY AUTOINCREMENT, index TEXT, start INTEGER, end INTEGER, start2 INTEGER, end2 INTEGER, x TEXT, y TEXT, view TEXT, itemid TEXT, category TEXT, title TEXT, chapter TEXT, dataCounter TEXT, customFontFamily TEXT, customFontSize TEXT, formatting1 TEXT)`)
  // });

  table_columns = {};
  tables = Object.keys(schema);

  //drop tables
  for(let i = 0; i < tables.length; i++){
    db.transaction(tx => {
      tx.executeSql(`DROP TABLE ${tables[i]}`)
    });
  }

  //create tables if not exists
  for(let i = 0; i < tables.length; i++){
    if(schema[tables[i]].length > 0){
      let columns = [];
      for(let j = 0; j < schema[tables[i]].length; j++){
        columns = Object.keys(schema[tables[i]][j]).splice(0,Object.keys(schema[tables[i]][j]).length-1); //takes the id key to be the last column
        table_columns[tables[i]] = columns;
        columns = "id INTEGER PRIMARY KEY AUTOINCREMENT, " + columns.map((column) => `${column} TEXT`).join(', ');
        // alert(columns);
      }
      db.transaction(tx => {
        tx.executeSql(`CREATE TABLE IF NOT EXISTS ${tables[i]} (${columns})`)
      });
      db.transaction(tx => {
        tx.executeSql(`DELETE FROM ${tables[i]}`, null, (txObj, resultSet)=>{if(resultSet.rowsAffected>0) {}}, (txObj, error)=>{alert(error)})
      });
      // alert(tables[i])
    }
  }

  //populate tables
  for(let i = 0; i < tables.length; i++){
    // db.serialize(function(){ //a guarantee that all the rows are inserted in order
      for(let j = 0; j < data[tables[i]].length; j++){
        let columns = Object.keys(data[tables[i]][j]).splice(0,Object.keys(data[tables[i]][j]).length-1); //takes the id key to be the last column
        columns = columns.map((column) => `${column}`).join(', ');
        // alert(columns);
        let values = Object.values(data[tables[i]][j]).splice(0, Object.values(data[tables[i]][j]).length-1);
        values = JSON.parse(JSON.stringify(values));
        // alert(values);
        let v = [];
        // values = values.map((value) => `'${value}'`).join(', ');
        // values = values.map((value) => {v.push(value.toString()); return value.toString();}).join(', ');
        values = values.map((value) => {(typeof value === 'object')?v.push(JSON.stringify(value)):v.push(value); return (typeof value === 'object')?JSON.stringify(value):value;}).join(', ');//to stringyfy an object within an object

        // alert(values);
        // let valuesPlaceholder = Object.values(data[tables[i]][j]).splice(0, Object.values(data[tables[i]][j]).length-1).map(() => "?").join(', ');
        let valuesPlaceholder = v.map(() => "?").join(', ');
        
        // values = values.map((value) => `${value}`).join(', ');
        // alert(columns);
        // alert(valuesPlaceholder);
        // alert(values);
        // create the statement for the insertion of just ONE record
        let query = `INSERT INTO ${tables[i]} (${columns}) ` + `VALUES (${valuesPlaceholder})`; 

        // alert(query);
        // alert(values[0]);
        // alert(v[0]);
        // 'prepare' returns a 'statement' object which allows us to 
        // bind the same query to different parameters each time we run it
        // let statement = db.prepare_v2(query);
        // statement.run(values, function (err) { 
        //   if (err) throw err;
        // });

        db.transaction(tx => {
          tx.executeSql(query, v, (txObj, resultSet)=>{/*alert(resultSet.insertId)*/}, (txObj, error)=>{alert(error)})
        });

      }
    // })
    // statement.finalize(); // 'finalize' basically kills our ability to call .run(...) on the 'statement' object again. Optional.
  }
  // for(let i = 0; i < tables.length; i++){
  //   if(data[tables[i]].length > 0){
  //     db.transaction(tx => {
  //       tx.executeSql(`SELECT * FROM ${tables[i]}`, null, (txObj, resultSet)=>{alert(JSON.stringify(resultSet.rows._array))}, (txObj, error)=>{alert(error)})
  //     });
  //   }
  // }

  // let testArtist = [
  //   ["string", 1, 2, "string"],
  //   ["string", 3, 4, "string"]
  // ];

  // // create the statement for the insertion of just ONE record
  // let artistQuery = 
  //   "INSERT INTO artists (artist, numSongs, numAlbums, picture) " +
  //   "VALUES (?, ?, ? ,?)"; 

  // // 'prepare' returns a 'statement' object which allows us to 
  // // bind the same query to different parameters each time we run it
  // let statement = db.prepare(artistQuery);

  // // run the query over and over for each inner array
  // db.serialize(function(){ //a guarantee that all the rows are inserted in order
  //   for (let i = 0; i < testArtist.length; i++) {
  //     statement.run(testArtist[i], function (err) { 
  //         if (err) throw err;
  //     });
  //   }
  // })
  // statement.finalize(); // 'finalize' basically kills our ability to call .run(...) on the 'statement' object again. Optional.
}// end of databaseCreate()

const databaseSetup = async (arg) => {
  if(Platform.OS.toString() !== 'web'){
    if(arg.action === 'dataLoad'){
      if(!(await FileSystem.getInfoAsync(FileSystem.documentDirectory + 'SQLite/example.db')).exists){
        // alert('example.db does not exist');
        db = SQLite.openDatabase('example.db');
        databaseCreate();
        
        // await db.closeAsync();
        // db = SQLite.openDatabase('example.db');
        initials.refreshCount = initials.refreshCount + 1;//fetch fresh
      }else{
        // alert('example.db exists');
        db = SQLite.openDatabase('example.db');

        table_columns = {};
        tables = Object.keys(schema);
        // alert("databaseSetup tables.length: " + tables.length + " " + tables.map(v=>v).join(', '));
        //create tables if not exists
        for(let i = 0; i < tables.length; i++){
          if(schema[tables[i]].length > 0){
            let columns = [];
            for(let j = 0; j < schema[tables[i]].length; j++){
              columns = Object.keys(schema[tables[i]][j]).splice(0,Object.keys(schema[tables[i]][j]).length-1); //takes the id key to be the last column
              table_columns[tables[i]] = columns;
              columns = "id INTEGER PRIMARY KEY AUTOINCREMENT, " + columns.map((column) => `${column} TEXT`).join(', ');
              // alert(columns);
            }
            db.transaction(tx => {
              tx.executeSql(`CREATE TABLE IF NOT EXISTS ${tables[i]} (${columns})`)
            });
            // db.transaction(tx => {
            //   tx.executeSql(`DELETE FROM ${tables[i]}`, null, (txObj, resultSet)=>{if(resultSet.rowsAffected>0) {}}, (txObj, error)=>{alert(error)})
            // });
            // alert(tables[i])
          }
        }

        // await db.closeAsync();
        // db = SQLite.openDatabase('example.db');
        initials.refreshCount = initials.refreshCount + 1;//fetch fresh
      }
    }else{
      if(arg.action === 'clear'){
        alert('database cleared');

        await db.closeAsync();
        db = SQLite.openDatabase('example.db');
        databaseCreate();
        initials.refreshCount = initials.refreshCount + 1;//fetch fresh
      }else{
        if(arg.action === 'clearindexcord'){
          alert('indexcord cleared');
  
          await db.closeAsync();
          db = SQLite.openDatabase('example.db');
          db.transaction(tx => {
            tx.executeSql(`DELETE FROM indexcord`, null, (txObj, resultSet)=>{if(resultSet.rowsAffected>0) {}}, (txObj, error)=>{alert(error)})
          });
          // initials.refreshCount = initials.refreshCount + 1;//fetch fresh
        }
      }
    }
  }
}


// const {CalendarModule} = NativeModules;
// CalendarModule.createCalendarEvent(
//   'testName',
//   'testLocation',
//   error => {
//     console.error(`Error found! ${error}`);
//   },
//   eventId => {
//     console.log(`event id ${eventId} returned`);
//   },
// );

// CalendarModule.createCalendarEvent('testName', 'testLocation', (error, eventId) => {
//   if (error) {
//     alert(`Error found! ${error}`);
//     console.error(`Error found! ${error}`);
//   }
//   alert(`event id ${eventId} got`);
//   console.log(`event id ${eventId} got`);

//   // AndroidShell.executeCommand("ls", (result) => {
//   //   this.setState({ result: 'yeu : ' + result });
//   //   alert('Result :', result);
//   //   console.log('Result :', result);
//   // });

// });

// const CalendarModuleF = async () =>{
//   try {
//     const eventId = await CalendarModule.createCalendarEvent(
//       'Party',
//       'My House',
//     );
//     alert(`event id ${eventId}`);
//     console.log(`event id ${eventId}`);
//   } catch (e) {
//     alert(e);
//     console.error(e);
//   }
// }
// CalendarModuleF();

const appData = (uri,method,body,remote,output) => {
  if(output && output !==0) {
    alert("david 1");
    // output = JSON.parse(output);
    alert(output);
    let v = [];
    output = output.map((value) => {v.push(value); return value;}).join(', ');
    output = v;
    return output;
  };
  
  let endpoint = '/api/workouts/';
  let i = uri.indexOf(endpoint)
  let uri2 = uri.slice(i+endpoint.length,)
  // let output = [];
  // let getOutputCallback = (outputCallback) =>{
  //   output = outputCallback;
  // }

  let resource = '';
  let id = '';
  let queryParam = '';

  if(uri2.indexOf('/')!=-1){
    let arr = uri2.split('/');
    if(arr[0] && arr[0]!=="") resource = arr[0];
    if(arr[1] && arr[1]!=="") id = arr[1];
  }
  if(uri2.indexOf('?')!=-1){
    let arr = uri2.split('?');
    if(arr[0] && arr[0]!=="") resource = arr[0];
    if(arr[1] && arr[1]!=="") queryParam = arr[1];
  }
  // resource = resource.trim();
  // id = id.trim();
  // queryParam = queryParam.trim();
  alert(resource);
  // alert(id);

  let db;
  if(!remote) db = SQLite.openDatabase('example.db');

  if(method === "" || method.toUpperCase() === "GET"){
    // if(remote === false && !navigator){
    // if(remote === false && (typeof Platform!=='undefined') && (Platform.OS === "android" || Platform.OS === "ios")){
    // if(remote === false && (typeof Platform!=='undefined')){
    // if(typeof Platform!=='undefined' && remote === false){
    // if(typeof window==='undefined' && (remote === false)){
    if(remote === false && Platform.OS !== 'web'){
      if(id && id !== ""){
        let ids = id.split(',')
        // console.log(ids)
        if(Array.isArray(ids) && ids.length>1){
          // alert('id has something > 1');
          // let out = []
          // for(let i =0;i<ids.length;i++){
          //   db.transaction(tx => {
          //     tx.executeSql(`SELECT * FROM ${resource} WHERE id = ?`, [ids[i]], (txObj, resultSet)=>{out[i] = JSON.stringify(resultSet.rows._array)}, (txObj, error)=>{alert(error)})
          //   });
          // }
          // output = out;
          db.transaction(tx => {
            tx.executeSql(`SELECT * FROM ${resource} WHERE id in ?`, [ids], (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
          });
        }else{
          // alert('id has something');
          db.transaction(tx => {
            tx.executeSql(`SELECT * FROM ${resource} WHERE id = ?`, [id], (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
          });
        }
      }else{
        alert('id has none');
        let query = `SELECT * FROM ${resource}`;
        db.transaction(tx => {
          tx.executeSql(query, null, (txObj, resultSet)=>{output = (JSON.stringify(resultSet.rows._array)); appData("","","","",output);}, (txObj, error)=>{alert(error)})
          // tx.executeSql(query, null, (txObj, resultSet)=>{output = resultSet.rows._array}, (txObj, error)=>{alert(error)})
        });
      }
    }else{
      alert('fetch');
      fetch(uri)
      .then(res => res.json())
      .then(data => {output = data})
      .catch(err => {
        console.log('err:'+err+' dav2 resource:'+resource);
      })
    }
  }else{
    if(method.toUpperCase() === "DELETE"){
      if(id !== ""){
        let ids = id.split(',')
        if(Array.isArray(ids) && ids.length>1){
          let out = []
          for(let i =0;i<ids.length;i++){
            db.transaction(tx => {
              tx.executeSql(`DELETE FROM ${resource} WHERE id = ?`, [ids[i]], (txObj, resultSet)=>{out[i] = JSON.stringify(resultSet.rows._array)}, (txObj, error)=>{alert(error)})
            });
          }
          output = out;
        }else{
          db.transaction(tx => {
            tx.executeSql(`DELETE FROM ${resource} WHERE id = ?`, [id], (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array)}, (txObj, error)=>{alert(error)})
          });
        }
      }else{
        db.transaction(tx => {
          tx.executeSql(`DELETE FROM ${resource}`, null, (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array)}, (txObj, error)=>{alert(error)})
        });
      }
    }else{
      if(method.toUpperCase() === "POST"){
        let columns = db.rawQuery("PRAGMA table_info(" + resource + ")", null);
        columns = columns.splice(1,columns.length);
        columns = columns.map((column) => `${column}`).join(', ');
        // alert(columns);
        let values = body;
        values = values.splice(1,values.length);
        values = JSON.parse(JSON.stringify(values));
        // alert(values);
        let v = [];
        // values = values.map((value) => `'${value}'`).join(', ');
        values = values.map((value) => {v.push("'" + value.toString() + "'"); return "'" + value.toString() + "'";}).join(', ');
        
        // alert(values);
        // let valuesPlaceholder = Object.values(data[tables[i]][j]).splice(0, Object.values(data[tables[i]][j]).length-1).map(() => "?").join(', ');
        let valuesPlaceholder = v.map(() => "?").join(', ');
        
        // values = values.map((value) => `${value}`).join(', ');
        // alert(columns);
        // alert(valuesPlaceholder);
        // alert(values);
        // create the statement for the insertion of just ONE record
        let query = `INSERT INTO ${resource} (${columns}) ` + `VALUES (${valuesPlaceholder})`; 

        db.transaction(tx => {
          tx.executeSql(query, v, (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array)}, (txObj, error)=>{alert(error)})
        });
      }
    }
  }
  // console.log('resource:',resource);
  // console.log('id:',id);
  // console.log('query:',query);
  // console.log('remote:',remote);

  // fetch('../data/db.json')
  //   .then((response) => response.json())
  //   .then((json) => console.log(json));
  // alert(output);
  alert('david 2');
  // return output;
  // alert(data[resource]);
  // return data[resource];
}
const appDataAsync = async (uri,method,body,remote,output) => {
  // if(output && output !==0) {//using callback
  //   alert("david 1");
  //   // output = JSON.parse(output);
  //   alert(output);
  //   let v = [];
  //   output = output.map((value) => {v.push(value); return value;}).join(', ');
  //   output = v;
  //   return output;
  // };

  // alert('in appDataAsync body: ' + body);
  return new Promise((resolve, reject) => {
    // let db = SQLite.openDatabase('example.db');
    let endpoint = '/api/workouts/';
    let i = uri.indexOf(endpoint)
    let uri2 = uri.slice(i+endpoint.length,)
    // let output = [];
    // let getOutputCallback = (outputCallback) =>{
    //   output = outputCallback;
    // }

    //needed to be used in SQL statements
    let resource = '';
    let id = '';
    let queryParam = '';
    let ids = [];
    let queryParams = [];

    if(uri2.indexOf('/')!=-1){
      let arr = uri2.split('/');
      if(arr[0] && arr[0]!=="") resource = arr[0];
      if(arr[1] && arr[1]!=="") id = arr[1];
    }
    if(uri2.indexOf('?')!=-1){
      let arr = uri2.split('?');
      if(arr[0] && arr[0]!=="") resource = arr[0];
      if(arr[1] && arr[1]!=="") queryParam = arr[1];
    }
    if(uri2.indexOf('/')==-1 && uri2.indexOf('?')==-1){resource = uri2;}

    // alert('resource:'+resource);
    // alert('method:'+method);
    // alert('body:'+body);
    // alert(id);
    // alert('queryParam:'+queryParam);
    if(id && id !== ""){
      ids = id.split(',')
    }
    
    let s = [];
    let keys = [];
    let values = [];
    if(queryParam && queryParam !== ""){
      queryParams = queryParam.split('&');
      for(let i =0;i<queryParams.length;i++){
        s = queryParams[i].split('=');
        keys.push(s[0]);
        values.push(s[1]);
      }
    }
    let conditions = [];
    if(resource.toLowerCase() == "notes"){
      let k = keys.findIndex((item) => item == 'q');
      if (k !==-1) conditions.push(`WHERE title LIKE '%${values[k]}%' OR details LIKE '%${values[k]}%'`);
      k = keys.findIndex((item) => item == '_sort');
      if (k !==-1) {
        conditions.push(`ORDER BY ${values[k]}`);
        k = keys.findIndex((item) => item == '_order');
        if (k !==-1) conditions.push(`${values[k]}`);
      }
      // alert('conditions:'+conditions.join(' '));
    }
    // db.transaction(tx => {
    //   tx.executeSql(`SELECT * FROM notes WHERE id = ?`, [769], (txObj, resultSet)=>{alert(JSON.stringify(resultSet.rows._array))}, (txObj, error)=>{alert(error)})
    // });

    let db;
    if(!remote) db = SQLite.openDatabase('example.db');

    if(method === "" || method.toUpperCase() === "GET"){
      // if(remote === false && !navigator){
      // if(remote === false && (typeof Platform!=='undefined') && (Platform.OS === "android" || Platform.OS === "ios")){
      // if(remote === false && (typeof Platform!=='undefined')){
      // if(typeof window==='undefined' && (remote === false)){
      // if(remote === false && Platform && Platform.OS && Platform.OS !== 'web'){
      if(remote === false){
        if(id && id !== ""){
          // let ids = id.split(',')
          if(Array.isArray(ids) && ids.length>1){
            // alert('id has something > 1 '+ids);
            // let out = []
            // for(let i =0;i<ids.length;i++){
            //   db.transaction(tx => {
            //     tx.executeSql(`SELECT * FROM ${resource} WHERE id = ?`, [ids[i]], (txObj, resultSet)=>{out[i] = JSON.stringify(resultSet.rows._array)}, (txObj, error)=>{alert(error)})
            //   });
            // }
            // output = out;
            let query = `SELECT * FROM ${resource} WHERE id in (` + ids.join(',') + `)`;
            db.transaction(tx => {
              tx.executeSql(query, null, (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
            });
            // let query = `SELECT * FROM ${resource} WHERE id in ?`;
            // alert(query);
            // db.transaction(tx => {
            //   tx.executeSql(query, [(ids.join(','))], (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
            // });
          }else{
            // ------------------- check here for the indexcord error of
            // cannot read property transaction of undefined
            // alert("resource: " + resource);
            let query = `SELECT * FROM ${resource} WHERE id = ?`;
            db.transaction(tx => {
              tx.executeSql(query, [id], (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
            });
          }
        }else{
          // alert('id has none');
          // alert('keys:'+JSON.stringify(keys));
          // alert('values:'+JSON.stringify(values));
          let query = `SELECT * FROM ${resource}`;
          if(conditions && conditions.length > 0){query = query + ' ' + conditions.join(' ')};
          // alert('id has none query:'+query);
          db.transaction(tx => {
            tx.executeSql(query, null, (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
            // tx.executeSql(query, null, (txObj, resultSet)=>{output = (JSON.stringify(resultSet.rows._array)); appData("","","","",output);}, (txObj, error)=>{alert(error)})
          });
        }
      }else{
        //remote true get
        // alert('fetch ' + uri);
        fetch(uri)
        .then(res => res.json())
        .then(data => {output = JSON.stringify(data); resolve(output);})
        .catch(err => {
          reject('err:'+err+' dav2 resource:'+resource);
        })
      }
    }else{
      if(method.toUpperCase() === "DELETE"){
        // if(remote === false && Platform && Platform.OS && Platform.OS !== 'web'){
        if(remote === false){
          if(id !== ""){
            let ids = id.split(',')
            if(Array.isArray(ids) && ids.length>1){
              let query = `DELETE FROM ${resource} WHERE id in (` + ids.join(',') + `)`;
              // alert('delete ids:'+query);
              db.transaction(tx => {
                tx.executeSql(query, null, (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
              });
            }else{
              db.transaction(tx => {
                tx.executeSql(`DELETE FROM ${resource} WHERE id = ?`, [id], (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
              });
            }
          }else{
            db.transaction(tx => {
              tx.executeSql(`DELETE FROM ${resource}`, null, (txObj, resultSet)=>{output = JSON.stringify(resultSet.rows._array); resolve(output);}, (txObj, error)=>{reject(error)})
            });
          }
        }else{
          //remote true delete
          fetch(uri, {method: 'DELETE'})
          .then(res => res.json())
          .then(data => {output = JSON.stringify(data); resolve(output);})
          .catch(err => {
            reject('err:'+err+' dav2 resource:'+resource);
          })
        }
      }else{
        if(method.toUpperCase() === "POST"){
          // if(remote === false && Platform && Platform.OS && Platform.OS !== 'web'){
          if(remote === false){
            // let tc = db.rawQuery("PRAGMA table_info(" + resource + ")", null);
            // alert('tc:'+tc);
            // columns = db.rawQuery(`SELECT name FROM pragma_table_info(${resource}) ORDER BY cid`);
            // alert('rawquery2:'+columns);
            // columns = columns.splice(1,columns.length);
            // alert('IN POST table_columns: ' + table_columns + ' resource: ' + resource + ' body: ' + body);
            let columns = table_columns[resource].map((column) => `${column}`).join(', ');
            // alert('IN POST columns:'+columns);
            let values = Object.values(body);
            // alert('IN POST body object:'+values);
            values = values.splice(0, values.length);
            // alert('IN POST body splice:'+values);
            values = JSON.stringify(values);
            // alert('IN POST body stringify:'+values);
            values = JSON.parse(values);
            // alert('IN POST body parse:'+values);
            let v = [];
            // values = values.map((value) => `'${value}'`).join(', ');
            // values = values.map((value) => {(typeof value === 'object')?v.push(JSON.stringify(value)):v.push(value); return (typeof value === 'object')?JSON.stringify(value):value;}).join(', ');//to stringyfy an object within an object
            values = values.map((value) => {(typeof value === 'object')?v.push(value):v.push(value); return (typeof value === 'object')?value:value;}).join(', ');//to stringyfy an object within an object
            // alert('IN POST body map:'+v.toString());
            let valuesPlaceholder = v.map(() => "?").join(', ');
            
            // values = values.map((value) => `${value}`).join(', ');
            // alert(columns);
            // alert(valuesPlaceholder);
            // alert(values);
            // create the statement for the insertion of just ONE record
            let query = `INSERT INTO ${resource} (${columns}) ` + `VALUES (${valuesPlaceholder})`; 
            // alert('IN POST query:'+query+' '+v);
            db.transaction(tx => {
              tx.executeSql(query, v, (txObj, resultSet)=>{output = JSON.stringify(resultSet.insertId); resolve(output);}, (txObj, error)=>{reject(error)})
            });
          }else{
            //remote true post
            fetch(uri, {method: 'POST', headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'}, body: JSON.stringify(body)})
            .then(res => res.json())
            .then(data => {output = JSON.stringify(data); resolve(output);})
            .catch(err => {
              reject('err:'+err+' dav2 resource:'+resource);
            })
          }
        }
      }
    }
  })
  // console.log('resource:',resource);
  // console.log('id:',id);
  // console.log('query:',query);
  // console.log('remote:',remote);

  // fetch('../data/db.json')
  //   .then((response) => response.json())
  //   .then((json) => console.log(json));

  // alert(output);
  // alert('david 2');
  // return output;
  // alert(data[resource]);
  // return data[resource];

  // alert("david 1");
  // // output = JSON.parse(output);
  // alert(output);
  // let v = [];
  // output = output.map((value) => {v.push(value); return value;}).join(', ');
  // output = v;
}

// const setLocalData = async (key, value) => {
//   try {
//     const jsonValue = JSON.stringify(value);
//     await AsyncStorage.setItem(key, jsonValue);
//   } catch (e) {
//     // saving error
//   }
// };
// const getLocalData = async (key) => {
//   try {
//     const jsonValue = await AsyncStorage.getItem(key);
//     return jsonValue != null ? JSON.parse(jsonValue) : null;
//   } catch (e) {
//     // error reading value
//   }
// };

const handleMediaClick2 = (e, modeUser, what, content) => {
  modeUser = modeUser.trim();
  // console.log(modeUser);
  
  if(mode == 'play' && modeUser != 'pause') {Speech.stop(); setMode('stop');}
  if(modeUser != 'stop') Speech.speak(what + modeUser);
  if(modeUser == 'play'){
    // console.log('play');
    // console.log(sObj.textToSpeech);
    // console.log(textToSpeechGlobal);

    if(mode != 'pause'){
      let userSelectedText = getUserSelectedText();
      if(!userSelectedText.toString()){
        if(textToSpeechGlobal && textToSpeechGlobal[textToSpeechGlobal.length-1] && textToSpeechGlobal[textToSpeechGlobal.length-1].mode === 'pause'){
          // console.log('textToSpeechGlobal');
          position = textToSpeechGlobal[textToSpeechGlobal.length-1].position;
          word = textToSpeechGlobal[textToSpeechGlobal.length-1].word;
          // start = sObj.textToSpeech[0].start + sObj.textToSpeech[0].position;
          // end = sObj.textToSpeech[0].start + sObj.textToSpeech[0].position + 100;
          start = textToSpeechGlobal[textToSpeechGlobal.length-1].start;
          end = textToSpeechGlobal[textToSpeechGlobal.length-1].end;
          ourText = content.slice(start,Speech.maxSpeechInputLength)
        }else{
          // console.log('content');
          //reset first
          if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal.map(obj => obj.id));
          position=0;
          word = "";
          start = 0;
          end = 2000;
          ourText = "";

          ourText = content.slice(start,Speech.maxSpeechInputLength)
          // ourText = p.slice(start,2000)
        }
      }else{
        position = 0;
        word = "";
        start = getUserSelectedRange[0];
        end = getUserSelectedRange[1];
        ourText = userSelectedText.toString();
      }
      // console.log("position: " + position);
      // console.log("word: " + word);
      // console.log("start: " + start);
      // console.log("end: " + end);
      // console.log("ourText: " + ourText);

      Speech.speak(ourText, {
        // voice: "com.apple.ttsbundle.Samantha-compact",
        _voiceIndex: sObj.media.voice,
        language: "en",
        pitch: sObj.media.pitch,
        rate: sObj.media.rate,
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
      let userSelectedText = getUserSelectedText();
      if(!userSelectedText.toString()){
        if(textToSpeechGlobal && textToSpeechGlobal[textToSpeechGlobal.length-1] && textToSpeechGlobal[textToSpeechGlobal.length-1].mode === 'pause'){
          // console.log('textToSpeechGlobal');
          position = textToSpeechGlobal[textToSpeechGlobal.length-1].position;
          word = textToSpeechGlobal[textToSpeechGlobal.length-1].word;
          start = textToSpeechGlobal[textToSpeechGlobal.length-1].start;
          end = textToSpeechGlobal[textToSpeechGlobal.length-1].end;
          ourText = content.slice(start,Speech.maxSpeechInputLength)
        }else{
          // console.log('content');
          //reset first
          if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal.map(obj => obj.id));
          position=0;
          word = "";
          start = 0;
          end = 2000;
          ourText = "";

          ourText = content.slice(start,Speech.maxSpeechInputLength)
          // ourText = p.slice(start,2000)
        }
      }else{
        position = 0;
        word = "";
        start = getUserSelectedRange[0];
        end = getUserSelectedRange[1];
        ourText = userSelectedText.toString();
      }

      // if (Platform.OS !== 'android') {//resume does not work on android
      //   Speech.resume();
      // }else{
        Speech.speak(ourText, {
          // voice: "com.apple.ttsbundle.Samantha-compact",
          _voiceIndex: sObj.media.voice,
          language: "en",
          pitch: sObj.media.pitch,
          rate: sObj.media.rate,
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
    if(modeUser == 'reset'){
      selection = {};
      selected = [];
      setSelectionRangeLeft([0,0]);
      setSelectionRange([0,0]);
      setSelectionRangeRight([0,content.toString().length]);
      setSelectionText('');
      if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal[textToSpeechGlobal.length - 1].id);
      position=0;
      word = "";
      start = 0;
      end = 2000;
      ourText = "";
      console.log('reset');
    }else{
      if(modeUser == 'pause'){
        // Speech.pause();
        Speech.stop();
        if(sObj.title && textToSpeechGlobal && textToSpeechGlobal.length > 0) removeTextToSpeech(textToSpeechGlobal[textToSpeechGlobal.length - 1].id);
        if(sObj.title && mode == 'play') saveTextToSpeech({mode: modeUser, date: `${Date.now()}`, type: '', title: sObj.title, chapter: options.chapter, paragraph: options.paragraph, start: start, end: end, position: position, word: word});
      }else{
        if(modeUser == 'stop'){
          Speech.stop();
        }else{
          if(modeUser == 'settings'){
            handleReset(what);
          }else{
            console.log(modeUser)
          }
        }
      }
    }
  }
  setMode(modeUser);
}
//****************** */ End of external function definitions***************************


function Search2() {
  // let initials = props.initials;

  // [initials.fontsLoaded] = useFonts({
  //   'Custom-Font': require('../assets/fonts/Cambria-Font-For Android.ttf'),
  //   'Custom-Font1': require('../assets/fonts/BubblerOne-Regular.ttf'),
  //   'Custom-Font2': require('../assets/fonts/Caladea-Regular.ttf'),
  //   'Custom-Font3': require('../assets/fonts/FiraSans-Light.ttf'),
  //   'Custom-Font4': require('../assets/fonts/Sniglet-Regular.ttf'),
  //   'Custom-Font5': require('../assets/fonts/PlaypenSans-VariableFont_wght.ttf')
  // });

  // console.log(initials.fontsLoaded);
  [initials.fontsLoaded] = useFonts({
    Quicksand_300Light,
    'Cambria': require('../assets/fonts/Cambria-Font-For Android.ttf'),
    Raleway_200ExtraLight,
    BubblerOne_400Regular,
    Caladea_400Regular,
    FiraSans_400Regular,
    'Sniglet': require('../assets/fonts/Sniglet-Regular.ttf'),
    'PlaypenSans': require('../assets/fonts/PlaypenSans-VariableFont_wght.ttf')
  });
  // console.log(initials.fontsLoaded);
  // alert('1 in Search2 function');

  // console.log(initials.fontsLoaded);
  // if (!fontsLoaded) {
  //   return <Text>Loading...</Text>;
  // }

  // console.log('Search2');
  // console.log('refreshCount: ' + initials.refreshCount);
  // console.log(initials.ref);
  let [searchTermP, setSearchTermP] = useState(initials.searchTermP);
  let [searchType, setSearchType] = useState(initials.searchType);
  let [searchOffset, setSearchOffset] = useState(initials.searchOffset);
  let [searchOffset2, setSearchOffset2] = useState(initials.searchOffset.value);
  let [sortOptionsVisible, setSortOptionsVisible] = useState(false);

  //...code from previously known App
  let [term, setTerm] = useState(initials.term);
  let [term2, setTerm2] = useState(initials.term2);
  let [sortBy, setSortBy] = useState('');
  let [orderBy, setOrderBy] = useState('asc');
  
  // let [category, setCategory] = useState();
  let [categories, setCategories] = useState(initials.categories);
  let [notes, setNotes] = useState(initials.notes);
  let [notesAll, setNotesAll] = useState(initials.notesAll);
  let [matches, setMatches] = useState(initials.matches);

  let [expandedValues, setExpandedValues] = useState(initials.expandedValues);
  let [expandedValues2, setExpandedValues2] = useState(initials.expandedValues2);
  let [remote, setRemote] = useState(initials.remote);
  // let [refreshCount, setRefreshCount] = useState(0);
  let [users, setUsers] = useState(initials.users);
  let [login, setLogin] = useState(initials.login);
  // let [global, setGlobal] = useState(initials);
  let [visible, setVisible] = useState(false);
  // let [showSearch, setShowSearch] = useState(true);
  let [loading , setLoading] = useState(notes.toString()===''?true:false);
  let [enableFormatting, setEnableFormatting] = useState(initials.enableFormatting);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState('add');
  // const [page, setPage] = useState('Search2');
  const [page, setPage] = useState(initials.page);
  const [params, setParams] = useState();
  
  const referenceElement = (element) => {
    // element.innerText="gogovie";
    // console.log(element);
    refElement = element;
    // alert('2 in referenceElement function');
  };
  const handleExpandedValues = (values) => {
    // console.log('handleExpandedValues');
    // console.log(initials.expandedValues);
    // console.log(values);

    initials.expandedValues = [...values];
    setExpandedValues([...values]);
  }
  const handleExpandedValues2 = (values) => {
    // console.log('handleExpandedValues2');
    // console.log(initials.expandedValues2);
    // console.log(values);

    initials.expandedValues2 = [...values];
    setExpandedValues2([...values]);
  }
  const handleModalOpen = (action) => {
    setModalAction(action);
    setModalOpen(true);
  }
  const handleSetParams = (obj) => {
    // console.log(obj);
    let oldParams = params;
    let keys = Object.keys(obj);
    if(params){
      for(let i=0;i<keys.length;i++){
        oldParams[keys[i]] = obj[keys[i]];
      }
      // params = oldParams;
      setParams(oldParams);
    }else{
      // params = obj;
      setParams(obj);
    };
  }
  const handleSetPage = (mypage, myparams) => {
    
    if(initials.page !== mypage){
      if(mypage === 'Search2'){
        // initials.isBack == true; //was originally this
        // initials.isBack == false;
      }else{
        // initials.isBack == false; //was originally this
        // initials.isBack == true;
      }
      initials.page = mypage;
      setPage(mypage);
    }else{
      if(mypage === 'Search2'){
        // initials.isBack == false;
      }else{
        // initials.isBack == false;
      }
    };
    // setParams(myparams);
  }

  // let main = document.getElementsByName('main')
  // let format = document.getElementsByName('format')
  // let side = document.getElementsByName('side')

  const handleIsBack = (isBack) => {
    // if(global.displayContentChange !== 0) initials.isBack = true;
    initials.isBack = isBack;
  }

  const handleSetGlobal = (obj, myparams) => {
    // console.log('handleSetGlobal run');
    // console.log(obj);
    // let oldGlobal = global;recently commented out
    let oldGlobal = initials;//recently added
    // let oldGlobal = initials.global;//recently added
    let keys = Object.keys(obj);
    if(global){
      for(let i=0;i<keys.length;i++){
        oldGlobal[keys[i]] = obj[keys[i]];
      };

      if(myparams){
        keys = Object.keys(myparams);
        for(let i=0;i<keys.length;i++){
          oldGlobal[keys[i]] = myparams[keys[i]];
        };
      }

      global = oldGlobal;
      // setGlobal(oldGlobal);
    }else{
      global = {...obj, ...myparams};
      // setGlobal(obj);
    };
    initials = global;//recently added

    //recently added
    if(myparams){
      let oldParams = params;
      keys = Object.keys(myparams);
      if(params){
        for(let i=0;i<keys.length;i++){
          oldParams[keys[i]] = myparams[keys[i]];
        }
        // params = oldParams;
        setParams(oldParams);
      }else{
        // params = params;
        setParams(myparams);
      };
    }
  }

  //************************ displayUri ******************** */
  //******************************************************** */
  // console.log(nestedListData)
  const displayUri = (uri, items, options, mainposition, position, screen) => {
    // convert url query (search) to 
    initials.options = options;
    // alert('displayUri page: ' + page);
    let sObj = {};
    // console.log(uri);
    let item = uri;
    // console.log(options);console.log(position);

    // if(Object.keys(uri).length !== 0){
    if(typeof uri === 'object' && !Array.isArray(uri) && uri !== null){
      // // if(options.from&&options.from.toLowerCase() !== 'search') {}
      // let dataCounter = options.chapterParagraphIndex + 1;
      // // let ranges2 = initials.useScrollView?initials.scrollViewData:initials.flatListData;
      // // try{
      // //   ranges2 = initials.useScrollView?
      // //     (initials.scrollViewDataPrevious && initials.scrollViewDataPrevious.filter(v=>v.id === item.id && v.category.toLowerCase() === item.category.toLowerCase() && v.chapter === options.chapter && v.dataCounter === dataCounter && v.view.toLowerCase() === options.view.toLowerCase()).length > 1?
      // //       initials.scrollViewDataPrevious.filter(v=>v.id === item.id && v.category.toLowerCase() === item.category.toLowerCase() && v.chapter === options.chapter && v.dataCounter === dataCounter && v.view.toLowerCase() === options.view.toLowerCase()):initials.scrollViewData)
      // //   :
      // //     (initials.flatListDataPrevious && initials.flatListDataPrevious.filter(v=>v.id === item.id && v.category.toLowerCase() === item.category.toLowerCase() && v.chapter === options.chapter && v.dataCounter === dataCounter && v.view.toLowerCase() === options.view.toLowerCase()).length > 1?
      // //       initials.flatListDataPrevious.filter(v=>v.id === item.id && v.category.toLowerCase() === item.category.toLowerCase() && v.chapter === options.chapter && v.dataCounter === dataCounter && v.view.toLowerCase() === options.view.toLowerCase()):initials.flatListData);
      // // }catch(err){
      // //   alert("Search2 displayUri: " + err + " initials.scrollViewDataPrevious.length: " + initials.scrollViewDataPrevious.length);
      // //   ranges2 = initials.useScrollView?initials.scrollViewData:initials.flatListData;
      // // }

      // let ranges2 = initials.useScrollView?initials.scrollViewData:initials.flatListData;
      // try{
      //   ranges2 = initials.useScrollView?
      //     (initials.scrollViewData && initials.scrollViewData.filter(v=>v.id === item.id && v.category.toLowerCase() === item.category.toLowerCase() && v.chapter === options.chapter && v.dataCounter === dataCounter && v.view.toLowerCase() === options.view.toLowerCase()).length > 1?
      //       initials.scrollViewData.filter(v=>v.id === item.id && v.category.toLowerCase() === item.category.toLowerCase() && v.chapter === options.chapter && v.dataCounter === dataCounter && v.view.toLowerCase() === options.view.toLowerCase()):initials.scrollViewData)
      //   :
      //     (initials.flatListData && initials.flatListData.filter(v=>v.id === item.id && v.category.toLowerCase() === item.category.toLowerCase() && v.chapter === options.chapter && v.dataCounter === dataCounter && v.view.toLowerCase() === options.view.toLowerCase()).length > 1?
      //       initials.flatListData.filter(v=>v.id === item.id && v.category.toLowerCase() === item.category.toLowerCase() && v.chapter === options.chapter && v.dataCounter === dataCounter && v.view.toLowerCase() === options.view.toLowerCase()):initials.flatListData);
      // }catch(err){
      //   alert("Search2 displayUri: " + err + " initials.scrollViewData.length: " + initials.scrollViewData.length);
      //   ranges2 = initials.useScrollView?initials.scrollViewData:initials.flatListData;
      // }

      // console.log("Search2 displayUri options:");
      // console.log(options);
      // console.log(item);
      // console.log(ranges2);
      // alert("1. Search2: page: " + page + " options.from: " + options.from);

      uri = uri.path;
      // console.log('search displayUri position: ' + position);
      // if(item && item.matches && item.matches.length>0 && item.matches[0].matches.length>0) uri = uri.replace('?', '-' + position + '?') + '&position=' + position
      // if(item && item.matches[0] && item.matches[0].matches && item.matches[0].matches.length>0) uri = uri.replace('?', '-' + position + '?') + '&position=' + position
      uri = uri.replace('?', '-' + position + '?') + '&position=' + position;
      // alert(uri);
      // console.log(uri);
      let search = uri.slice(uri.indexOf('?')+1,);
      search.split('&').forEach((pair) => {
        if(pair !== '') {
          let splitpair = pair.split('=');
          let key = splitpair[0];
          sObj[key] = splitpair[1];
        }
      });
      // initials.displayContentChange = initials.displayContentChange + 1;//recently added
      // sObj.displayContentChange = global.displayContentChange + 1;//recently commented out
      
      // if(sObj.isback && sObj.isback === 'true') {
      if(initials.isBack && initials.isBack === 'true') {
        initials.expandedValues2 = [initials.expandedValues2[0], initials.expandedValues2[1], true, true, initials.expandedValues2[4]];
        // initials.expandedValues2 = [initials.expandedValues2[0], [], true, true];
        initials.isBack = true;
        initials.displayContentChange = 0;
        if(initials.expandedValues2[1].length === 0) initials.searchTermP = [];
      }

      // initials.isBack == false;
      let myparams = { item: item, items: items, options: options, mainposition: mainposition, position: position, searchType: searchType, searchOffset: searchOffset, remote: remote, global: global, initials: initials, enableFormatting: enableFormatting, termExp: termExp, handleIsBack: handleIsBack, handleSetPage: handleSetPage, handleSetParams: handleSetParams, handleSetGlobal: handleSetGlobal, handleShowMainAppToolBar:handleShowMainAppToolBar, handleShowSideDrawer: handleShowSideDrawer, matchAllResult: matchAllResult, getUserSelectedText: getUserSelectedText, getNodeWithSelection: getNodeWithSelection, getAllTextBeforeSelection: getAllTextBeforeSelection, styleSelected: styleSelected, displayUri: displayUri, handleSetView: handleSetView, handleSetCurrentView: handleSetCurrentView, appData: appData, appDataAsync: appDataAsync };
      
      // sObj.item = item; sObj.items = items; sObj.options = options;
      // let keys = Object.keys(initials.global);
      // if(sObj){
      //   for(let i=0;i<keys.length;i++){
      //     sObj[keys[i]] = initials.global[keys[i]];
      //   }
      // }else{
      //   sObj = initials.global;
      // };

      // keys = Object.keys(initials);
      // if(sObj){
      //   for(let i=0;i<keys.length;i++){
      //     sObj[keys[i]] = initials[keys[i]];
      //   }
      // }else{
      //   sObj = initials;
      // };
      // sObj['initials'] = initials;

      handleSetGlobal(sObj, myparams);
      // setPage('Display2');
      // setParams({ item: item, items: items, options: options, mainposition: mainposition, position: position, searchType: searchType, searchOffset: searchOffset, remote: remote, global: global, initials: initials, enableFormatting: enableFormatting, termExp: termExp, handleIsBack: handleIsBack, handleSetGlobal: handleSetGlobal, handleShowMainAppToolBar:handleShowMainAppToolBar, handleShowSideDrawer: handleShowSideDrawer, matchAllResult: matchAllResult, getUserSelectedText: getUserSelectedText, getNodeWithSelection: getNodeWithSelection, getAllTextBeforeSelection: getAllTextBeforeSelection, styleSelected: styleSelected, displayUri: displayUri, handleSetView: handleSetView, handleSetCurrentView: handleSetCurrentView, appData: appData, appDataAsync: appDataAsync })
      handleSetPage('Display2', myparams);
    }else{
      // item =listItems[0][0];
      item = {};
      if(listItems[0]) item = listItems[0].filter((item, index) => item.category.toUpperCase()==='BOOKS')[0];
      // console.log('uri in displayUri');
      // console.log(uri);

      // alert("2. Search2: page: " + page + " options.from: " + options.from);

      // if(initials.isBack) if(global.id) uri = uri + '/' + global.term + '-' + global.id + '-' + global.position + '?header=' + global.header + '&subheader=' + global.subheader + '&id=' + global.id + '&title=' + global.title + '&date=' + global.date + '&place=' + global.place + '&duration=' + global.duration + '&mainposition=' + global.mainposition + '&term=' + global.term + '&position=' + global.position;
      let search = uri.slice(uri.indexOf('?')+1,);
      search.split('&').forEach((pair) => {
        if(pair !== '') {
          let splitpair = pair.split('=');
          let key = splitpair[0];
          sObj[key] = splitpair[1];
        }
      });
      // initials.displayContentChange = initials.displayContentChange + 1;//recently added
      // sObj.displayContentChange = global.displayContentChange + 1;//recently commented out
      // if(sObj.isback && sObj.isback === 'true') {
      if(initials.isBack && initials.isBack === 'true') {
        initials.expandedValues2 = [initials.expandedValues2[0], initials.expandedValues2[1], true, true, initials.expandedValues2[4]];
        // initials.expandedValues2 = [initials.expandedValues2[0], [], true, true];
        initials.isBack = true;
        initials.displayContentChange = 0;
        if(initials.expandedValues2[1].length === 0) initials.searchTermP = [];
      }

      // initials.isBack == false;
      let myparams = { item: item, items: items, options: options, mainposition: mainposition, position: position, searchType: searchType, searchOffset: searchOffset, remote: remote, global: global, initials: initials, enableFormatting: enableFormatting, termExp: termExp, handleIsBack: handleIsBack, handleSetPage: handleSetPage, handleSetParams: handleSetParams, handleSetGlobal: handleSetGlobal, handleShowMainAppToolBar:handleShowMainAppToolBar, handleShowSideDrawer: handleShowSideDrawer, matchAllResult: matchAllResult, getUserSelectedText: getUserSelectedText, getNodeWithSelection: getNodeWithSelection, getAllTextBeforeSelection: getAllTextBeforeSelection, styleSelected: styleSelected, displayUri: displayUri, handleSetView: handleSetView, handleSetCurrentView: handleSetCurrentView, appData: appData, appDataAsync: appDataAsync };
      
      // sObj.item = item; sObj.items = items; sObj.options = options;
      // let keys = Object.keys(initials.global);
      // if(sObj){
      //   for(let i=0;i<keys.length;i++){
      //     sObj[keys[i]] = initials.global[keys[i]];
      //   }
      // }else{
      //   sObj = initials.global;
      // };
      
      // keys = Object.keys(initials);
      // if(sObj){
      //   for(let i=0;i<keys.length;i++){
      //     sObj[keys[i]] = initials[keys[i]];
      //   }
      // }else{
      //   sObj = initials;
      // };
      // sObj['initials'] = initials;

      handleSetGlobal(sObj, myparams);
      // setPage(screen);
      // setParams({ item: item, items: items, options: options, mainposition: mainposition, position: position, searchType: searchType, searchOffset: searchOffset, remote: remote, global: global, initials: initials, enableFormatting: enableFormatting, termExp: termExp, handleIsBack: handleIsBack, handleSetGlobal: handleSetGlobal, handleShowMainAppToolBar:handleShowMainAppToolBar, handleShowSideDrawer: handleShowSideDrawer, matchAllResult: matchAllResult, getUserSelectedText: getUserSelectedText, getNodeWithSelection: getNodeWithSelection, getAllTextBeforeSelection: getAllTextBeforeSelection, styleSelected: styleSelected, displayUri: displayUri, handleSetView: handleSetView, handleSetCurrentView: handleSetCurrentView, appData: appData, appDataAsync: appDataAsync })
      handleSetPage(screen, myparams);
    }
  }

  // const displayUri2 = (uri, items, screen) => {//same as displayUri except the items
  //   // convert url query (search) to 
  //   let sObj = {};
  //   // console.log(uri.indexOf('?'));
  //   let item = uri;

  //   // console.log(uri);

  //   // if(Object.keys(uri).length !== 0){
  //   if(typeof uri === 'object' && !Array.isArray(uri) && uri !== null){
  //     // uri = uri.path;
  //     displayUri(uri);
  //   }else{
  //     item =listItems[0][0];
  //     navigation.navigate(screen);
  //   }

  //   // if(uri){
  //   //   let search = uri.slice(uri.indexOf('?')+1,);
  //   //   search.split('&').forEach((pair) => {
  //   //     if(pair !== '') {
  //   //       let splitpair = pair.split('=');
  //   //       let key = splitpair[0];
  //   //       sObj[key] = splitpair[1];
  //   //     }
  //   //   });
  //   //   sObj.displayContentChange = global.displayContentChange+1;
  //   //   handleSetGlobal(sObj);
  //   //   // // if('match' in item){
  //   //   // if(Object.keys(item).indexOf('match') !== -1){
  //   //   //   navigation.navigate("Display", { item: item,  global: global, handleSetGlobal: handleSetGlobal, handleShowMainAppToolBar:handleShowMainAppToolBar, handleShowSideDrawer: handleShowSideDrawer, matchAllResult: matchAllResult, getUserSelectedText: getUserSelectedText, getNodeWithSelection: getNodeWithSelection, getAllTextBeforeSelection: getAllTextBeforeSelection, styleSelected: styleSelected });
  //   //   // }else{
  //   //   //   navigation.navigate("Search");
  //   //   // }
  //   //   navigation.navigate("Display", { item: item, items: items, global: global, uri: uri, handleSetGlobal: handleSetGlobal, handleShowMainAppToolBar:handleShowMainAppToolBar, handleShowSideDrawer: handleShowSideDrawer, matchAllResult: matchAllResult, getUserSelectedText: getUserSelectedText, getNodeWithSelection: getNodeWithSelection, getAllTextBeforeSelection: getAllTextBeforeSelection, styleSelected: styleSelected, displayUri2: displayUri2 });
  //   // }else{
  //   //   navigation.navigate("Search");
  //   //   // console.log('uri:'+uri)
  //   //   // console.log('screen:'+screen)
  //   //   // console.log('item:'+item)
  //   // }
  //   // // history.push(uri);
  // }

  const handleShowMainAppToolBar = (show) => {
    handleSetGlobal({showMainAppToolBar: show})
    // handleSetGlobal({...global, showMainAppToolBar: show})
    
    if(show === 'main'){
      main[0].style.display="flex"
      format[0].style.display="none"
      console.log(main)
    }else{
      if(show === 'format'){
        main[0].style.display="none"
        format[0].style.display="flex"
        console.log(format)
      }else{
        main[0].style.display="none"
        format[0].style.display="none"
      }
    }
  }
  const handleShowSideDrawer = (show) => {
    handleSetGlobal({showSideDrawer: show})
    // handleSetGlobal({...global, showSideDrawer: show})
    if(show === 'temporary'){
      side[0].style.display="none"
      console.log(side)
      handleShowMainAppToolBar(null);
    }else{
      side[0].style.display="flex"
      console.log(side)
      handleShowMainAppToolBar(null);
    }
  }

  let uri = `${env.url_local_server}/api/workouts/notes/`;
  const generateUri =() => {
    uri = `${env.url_local_server}/api/workouts/notes`;
    if (term) {
      uri = uri + `?q=${term}`;
      if (sortBy) {
        uri = uri + `&_sort=${sortBy}`;
      }else{
        uri = uri + `&_sort=id`;
      }
      if (orderBy) {
        uri = uri + `&_order=${orderBy}`;
      }else{
        uri = uri + `&_order=asc`;
      }
    }else{
      if (sortBy) {
        uri = uri + `?_sort=${sortBy}`;
        if (orderBy) {
          uri = uri + `&_order=${orderBy}`;
        }else{
          uri = uri + `&_order=asc`;
        }
      }else{
        uri = uri + `?_sort=id`;
        if (orderBy) {
          uri = uri + `&_order=${orderBy}`;
        }else{
          uri = uri + `&_order=asc`;
        }
      }
    };

    // code for searching a single or selected note(s)
    if (term) {
      if(searchTermP.length>0){
        // if(!searchTermP.includes('all')){
          // if(global.header && global.header === global.title){
            uri = `${env.url_local_server}/api/workouts/notes`;
            // uri = uri + `/${global.id}?q=${term}`;
            uri = uri + `/${searchTermP[0].id}`;
            for(let i=1;i<searchTermP.length;i++) uri = uri + `,${searchTermP[i].id}`;
            // uri = uri + `?q=${term}`;
            // handleSetGlobal({...global, title: null});
          // }
        // }
      }
    };
  };

  const handleSetOrderBy = (newOrderBy) => {
    // initials.isBack = false;
    // if(!initials.isBack){
    setOrderBy(newOrderBy);
    // }
  };
  const handleSetSortBy = (newSortBy) => {
    // initials.isBack = false;
    // if(!initials.isBack){
    setSortBy(newSortBy);
    if(orderBy==='asc'){
      setOrderBy('desc');
    }else{
      setOrderBy('asc');
    }
    // }
  };
  const handleSetRemote = (value) => {
    setRemote(value);
    // handleSetGlobal({remote: value});
    initials.remote = value;
  };
  const handleSettings = (value, option) => {
    // alert(option+value);
    // initials.loading.categories = true;
    // initials.loading.notes = true;
    initials.isBack = false;
    initials.media = {voice: 0, pitch: 0.5, rate: 0.8};
    (option === 'remote' && value === true)?handleSetRemote(value):handleSetRemote(!value);
    (option === 'local' && value === true)?handleSetRemote(!value):handleSetRemote(value);
    (option === 'refresh' && value === true)?handleSetRemote(remote):handleSetRemote(!remote);
    
    // handleSetSearchTermP([],'');
    initials.term = '';initials.term2 = '';
    setTerm('');setTerm2(''); setSortBy(''); setOrderBy('');
    // fetchDataCategories(); fetchData(); fetchDataNotesAll();
    // setTerm(''); setTerm2(''); initials = { term: '', notes: [], login: [], users: [], matches: [], isBack: false, enableFormatting: false, searchType: '', searchTermP: [] }; setRefreshCount(refreshCount + 1); fetchDataCategories(); fetchData();
    initials.refreshCount = initials.refreshCount + 1;

    // handleSubmit(term2);
    // setRemote(value);
    // handleSetGlobal({remote: value});
    // initials.remote = value;
  };
  const handleSetTerm = (newTerm) => { 
    // initials.isBack = false;
    // if(!initials.isBack){
    
    initials.term = newTerm;
    setTerm(newTerm);

    // handleSetGlobal({term: newTerm});//recently commented out
    // }
  };
  const handleSetSearchType = (newSearchType) => {
    // initials.isBack = false;
    // if(!initials.isBack){
    initials.searchType = newSearchType;
    setSearchType(newSearchType);
    // handleSetGlobal({searchType: newSearchType});//recently commented out

    handleSetTerm(term2);
    let uri = '/display';
    if(global.id) uri = uri + '/' + global.term + '-' + global.id + '-' + global.position + '?header=' + global.header + '&subheader=' + global.subheader + '&id=' + global.id + '&name=' + global.name + '&title=' + global.title + '&date=' + global.date + '&place=' + global.place + '&duration=' + global.duration + '&mainposition=' + global.mainposition + '&term=' + global.term + '&position=' + global.position;
    displayUri(uri, {}, {chapter: -1, paragraph: -1}, -1, -1, 'Search2');//item, items, options, mainposition, position, page
    // }
  };
  const handleSetEnableFormatting = (value) => {
    setEnableFormatting(value);
    initials.enableFormatting = value;
  };

  //CRUD operations
  const handleDelete = async (id) => {
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/notes/` + id,'DELETE','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      const newNotes = notes.filter(note => note.id !== id)
      setNotes(newNotes);
      initials.notes[0] = newNotes;//recently added
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: notes');
    })

    // await fetch(`${env.url_local_server}/api/workouts/notes/` + id, {
    //   method: 'DELETE'
    // })
    // const newNotes = notes.filter(note => note.id !== id)
    // setNotes(newNotes)
  }
  const handleDeleteCategory = async (id) => {
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/categories/` + id,'DELETE','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      const newCategories = categories.filter(category => category.id !== id)
      setCategories(newCategories);
      initials.categories = newCategories;//recently added
      // handleSetGlobal({ categories: newCategories });//recently commented out
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: categories');
    })

    // await fetch(`${env.url_local_server}/api/workouts/categories/` + id, {
    //   method: 'DELETE'
    // })
    // const newCategories = categories.filter(category => category.id !== id)
    // setCategories(newCategories)
    // handleSetGlobal({ categories: newCategories });
  }

  const handleCreateMain = (obj) => {
    console.log(obj);
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/notes/`,'POST',obj,remote,0)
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
        setNotes([...notes, data]);
        initials.notes[0] = [...notes, data];//recently added
      }else{
        obj.id = data;
        setNotes([...notes, obj]);
        initials.notes[0] = [...notes, obj];//recently added
      }
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: notes');
    })

    // fetch(`${env.url_local_server}/api/workouts/notes/`, {
    //     method: 'POST',
    //     headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
    //     body: JSON.stringify(obj)
    //   })
    //   .then(res => res.json())
    //   .then(data => { setNotes([...notes, data]); })
    //   .catch(err => console.log(err))
  }
  const handleCategory = (obj) => {
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/categories/`,'POST',obj,remote,0)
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
        setCategories([...categories, data]); handleSetGlobal({ categories: [...categories, data] });
        initials.categories = [...categories, data];//recently added
      }else{
        obj.id = data;
        setCategories([...categories, obj]); handleSetGlobal({ categories: [...categories, obj] });
        initials.categories = [...categories, obj];//recently added
      }
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: categories');
    })

    // fetch(`${env.url_local_server}/api/workouts/categories/`, {
    //     method: 'POST',
    //     headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
    //     body: JSON.stringify(obj)
    //   })
    //   .then(res => res.json())
    //   .then(data => { setCategories([...categories, data]); handleSetGlobal({ categories: [...categories, data] });})
    //   .catch(err => console.log(err))
  }
  const handleCreateUsers = (obj) => {
    // fetch(`${env.url_local_server}/api/workouts/users/`, {
    //     method: 'POST',
    //     headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
    //     body: JSON.stringify(obj)
    //   })
    //   .then(res => res.json())
    //   .then(data => { setUsers([...notes, data]); })
    //   .catch(err => console.log(err))
  }
  const handleLogin = (obj) => {
    // fetch(`${env.url_local_server}/api/workouts/login/`, {
    //     method: 'POST',
    //     headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
    //     body: JSON.stringify(obj)
    //   })
    //   .then(res => res.json())
    //   .then(data => { setLogin([...login, data]); })
    //   .catch(err => console.log(err))
  }

  const termExp = (term, searchType) => {
    // let termRegExp = new RegExp(term, "gi");
    let termSplit = term.trim().split(/\s/);
    let termSplit2 = `\\b${term.trim()}\\b`;
    // let termSplit2 = term.trim();
    // if(searchType=='noexact') {
    //   // let termSplit2 = `\\b${termSplit[0]}\\b`;
    //   // termSplit2 = termSplit2 + `(?<=.*?(\\b${termSplit[1]})?\\b)` + `(?=\\s?(\\b${termSplit[1]})?\\b`;
    //   // termSplit2 = termSplit2 + `.*)`;
    //   // termRegExp = new RegExp(termSplit2, "gi");
    //   termSplit2 = `\\b${termSplit[0].trim()}\\b`;
    //   // if(termSplit.length > 1) termSplit2 = `\\3(\\b${termSplit[0]}\\b)||(\\b${termSplit[1]}\\b)\\4`;
    //   if(termSplit.length > 1) termSplit2 = `\\1\\b${termSplit[0].trim()}\\b\\2`;
    //   for(let j=1;j<termSplit.length;j++){
    //     termSplit2 = termSplit2 + `(?<=.*?(\\b${termSplit[j].trim()}\\b)?)` + `(?=\\s*?(\\b${termSplit[j].trim()}\\b)?` + `.*?)`;
    //     // termSplit2 = termSplit2 + `(?<=.*?(\\b${termSplit[j]})?\\b)` + `(?=\\s?(\\b${termSplit[j]})?\\b` + `.*)`;
    //   }
    //   // termSplit2 = termSplit2 + `.*)`;
    // }

    if(searchType=='noexact') {
      termSplit2 = `\\b${termSplit[0].trim()}\\b`;

      if(termSplit.length === 1) termSplit2 = `\\b${termSplit[0].trim()}\\b`;
      // termSplit2 = `.?${termSplit[0].trim()}.?`;
      // if(termSplit.length > 1) termSplit2 = `\\1\\b${termSplit[0].trim()}\\b\\2`;
      if(termSplit.length > 1) termSplit2 = `\\b${termSplit[0].trim()}\\b`;
      if(termSplit.length === 2) {
        // termSplit2 = termSplit2 + `(?<=\\b(${termSplit[1].trim()})?\\b[\\s])` + `(?=[\\s]\\b(${termSplit[1].trim()})?` + `\\b)`;
        termSplit2 = `(\\b${termSplit[0].trim()} ${termSplit[1].trim()}\\b)|` + `(\\b${termSplit[1].trim()} ${termSplit[0].trim()}\\b)|` + termSplit2 + `|\\b${termSplit[1].trim()}\\b`;
      }
      if(termSplit.length === 3) {
        // termSplit2 = `[\\1|\\3]?\\b${termSplit[0].trim()}\\b[\\2|\\4]?`;
        // termSplit2 = termSplit2 + `(?<=\\b([${termSplit[1].trim()}||${termSplit[2].trim()}])?\\b[\\s])` + `(?=[\\s]\\b([${termSplit[1].trim()}||${termSplit[2].trim()}])?` + `\\b)`;
        termSplit2 = `(\\b${termSplit[0].trim()} ${termSplit[1].trim()} ${termSplit[2].trim()}\\b)|` + `(\\b${termSplit[0].trim()} ${termSplit[1].trim()}\\b)|` + `(\\b${termSplit[1].trim()} ${termSplit[0].trim()}\\b)|` + `(\\b${termSplit[0].trim()} ${termSplit[2].trim()}\\b)|` + `(\\b${termSplit[2].trim()} ${termSplit[0].trim()}\\b)|` + `(\\b${termSplit[1].trim()} ${termSplit[2].trim()}\\b)|` + `(\\b${termSplit[2].trim()} ${termSplit[1].trim()}\\b)|` + termSplit2 + `|\\b${termSplit[1].trim()}\\b`+ `|\\b${termSplit[2].trim()}\\b`;
        // termSplit2 = termSplit2 + `(?<=\\b(${termSplit[2].trim()})?[\\s]?)` + `(?=[\\s]?(${termSplit[2].trim()})?` + `\\b)`;
        // termSplit2 = termSplit2 + `(?<=\\b(${termSplit[1].trim()})?[\\s]?)` + `(?=[\\s]?(${termSplit[1].trim()})?` + `\\b)` + `(?<=\\b(${termSplit[2].trim()})?[\\s]?)` + `(?=[\\s]?(${termSplit[2].trim()})?` + `\\b)`;
      }
      if(termSplit.length > 3){
        for(let j=1;j<termSplit.length;j++){
          termSplit2 = termSplit2 + `(?<=\\b(${termSplit[j].trim()})?[\\s]?)` + `(?=[\\s]?(${termSplit[j].trim()})?` + `\\b)`;
          // termSplit2 = termSplit2 + `(?<=[\\b|\\s]{0,3}(${termSplit[j].trim()})?[\\s]?)` + `(?=[\\s]?(${termSplit[j].trim()})?` + `[\\b|\\s]{0,3})`;

          // termSplit2 = termSplit2 + `(?<=\\b(${termSplit[j].trim()})?[\\b|\\s]?)` + `(?=[\\s|\\b]?(${termSplit[j].trim()})?` + `\\b)`;
          // termSplit2 = termSplit2 + `(?<=\\b(${termSplit[j].trim()})?[\\b|\\s]?)` + `(?=[\\s|\\b]?(${termSplit[j].trim()})?` + `\\b)`;
          // termSplit2 = termSplit2 + `(?<=.*?(\\b${termSplit[j]})?\\b)` + `(?=\\s?(\\b${termSplit[j]})?\\b` + `.*)`;
        }
      }
    }
    return termSplit2;
  }

  const contentBefore = (pageObj, chapterObj, paragraphObj, offset, hierarchy, data) => {
    let details = data.details;
    // ### start of reduced by tags
    if(initials.isStyledTags){      
      let newRegExp = new RegExp("<c\\d*>|<p\\d*>", "gm");
      if(details){
        let detailsReduced = details.replace(newRegExp, (match, offset, string) => {
          return match.slice(2,match.length-1);
        });
        details = detailsReduced;
      }
    }
    // ### end of reduced by tags

    let content = "";
    let pages;
    let chapters;
    let paragraphs;
    let positionOffset = 0;

    pages = data.pages && data.pages.split(',');
    chapters = data.chapters && data.chapters.split(',');
    paragraphs = data.paragraphs && data.paragraphs.split(',');

    if(hierarchy === 'page'){
      if(pageObj.position - offset > 0){
        positionOffset = pageObj.position - offset;
      }else{
        positionOffset = 0;
      }
      content = details.slice(parseInt(pages[positionOffset]), parseInt(pages[pageObj.position]));
    }else{
      if(hierarchy === 'chapter'){
        if(chapterObj.position - offset > 0){
          positionOffset = chapterObj.position - offset;
        }else{
          positionOffset = 0;
        }
        content = details.slice(parseInt(chapters[positionOffset]), parseInt(chapters[chapterObj.position]));
      }else{
        if(hierarchy === 'paragraph'){
          if(paragraphObj.position - offset > 0){
            positionOffset = paragraphObj.position - offset;
          }else{
            positionOffset = 0;
          }
          content = details.slice(parseInt(paragraphs[positionOffset]), parseInt(paragraphs[paragraphObj.position]));
        }
      }
    }

    return content;
  }
  const contentAfter = (pageObj, chapterObj, paragraphObj, offset, hierarchy, data) => {
    let details = data.details;
    // ### start of reduced by tags
    if(initials.isStyledTags){      
      let newRegExp = new RegExp("<c\\d*>|<p\\d*>", "gm");
      if(details){
        let detailsReduced = details.replace(newRegExp, (match, offset, string) => {
          return match.slice(2,match.length-1);
        });
        details = detailsReduced;
      }
    }
    // ### end of reduced by tags

    let content = "";
    let pages;
    let chapters;
    let paragraphs;
    let positionOffset = 0;

    pages = data.pages && data.pages.split(',');
    chapters = data.chapters && data.chapters.split(',');
    paragraphs = data.paragraphs && data.paragraphs.split(',');

    if(hierarchy === 'page'){
      if(pageObj.position + offset < pages.length){
        positionOffset = pageObj.position + offset;
      }else{
        positionOffset = pages.length;
      }
      content = details.slice(parseInt(pages[pageObj.position]), parseInt(pages[positionOffset]));
    }else{
      if(hierarchy === 'chapter'){        
        if(chapterObj.position + offset < chapters.length){
          positionOffset = chapterObj.position + offset;
        }else{
          positionOffset = chapters.length;
        }
        content = details.slice(parseInt(chapters[chapterObj.position]), parseInt(chapters[positionOffset]));
      }else{
        if(hierarchy === 'paragraph'){
          if(paragraphObj.position + offset < paragraphs.length){
            positionOffset = paragraphObj.position + offset;
          }else{
            positionOffset = paragraphs.length;
          }
          content = details.slice(parseInt(paragraphs[paragraphObj.position]), parseInt(paragraphs[positionOffset]));
        }
      }
    }

    return content;
  }

  const matchAllResult = (term, termRegExp, searchType, searchOffset, str, id, title, data, page_pattern, chapter_pattern, paragraph_pattern, others) => {
    let details = data.details;
    // console.log(others);
    if(others.isStyledTags === null || others.isStyledTags === true){
      if(term !== ''){
        // ### start of reduced by tags
        if(initials.isStyledTags){      
          // let newRegExp = new RegExp("(<c\\d*>[\\s*\\n*]<p\\d*>)|<p\\d*>", "gm");
          let newRegExp = new RegExp("<c\\d*>|<p\\d*>", "gm");
          // let newRegExp = new RegExp("<p\\d*>", "gm");
          let detailsReduced = str.replace(newRegExp, (match, offset, string) => {
            return match.slice(2,match.length-1);
          });
          str = detailsReduced;

          if(details){
            details = details.replace(newRegExp, (match, offset, string) => {
              return match.slice(2,match.length-1);
            });
            // details = detailsReduced;
          }
        }
        // ### end of reduced by tags
      }
    }else{

    }

    const matches = str.matchAll(termRegExp);
    const pageMatches = details?details.matchAll(page_pattern):null;
    const chapterMatches = details?details.matchAll(chapter_pattern):null;
    const paragraphMatches = details?details.matchAll(paragraph_pattern):null;    

    let matchesObj = [];
    let pageMatchesObj = [];
    let chapterMatchesObj = [];
    let paragraphMatchesObj = [];

    // let position = 0;
    // for (const match of paragraphMatches) {//end: value is wrong. value should be start of next
    //   paragraphMatchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, title: title, page: '', chapter: '', paragraph: ''});
    // }
    // position = 0;
    // for (const match of chapterMatches) {
    //   chapterMatchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, title: title, page: '', chapter: '', paragraph: ''});
    // }
    // position = 0;
    // for (const match of pageMatches) {
    //   pageMatchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, title: title, page: '', chapter: '', paragraph: ''});
    // }

    let v;
    let position = 0;
    v = data?data.paragraphs.split(','):[];
    for(let index = 0; index < v.length - 1; index++){
      paragraphMatchesObj.push({match: 'to be added later', start: parseInt(v[index]), end: parseInt(v[index + 1]), position: position++, title: title, page: '', chapter: '', paragraph: ''});
    };
    position = 0;
    v = data?data.chapters.split(','):[];
    for(let index = 0; index < v.length - 1; index++){
      chapterMatchesObj.push({match: 'to be added later', start: parseInt(v[index]), end: parseInt(v[index + 1]), position: position++, title: title, page: '', chapter: '', paragraph: ''});
    };
    position = 0;
    if(data){
    for (const match of pageMatches) {
      pageMatchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, title: title, page: '', chapter: '', paragraph: ''});
    }
    }

    position = 0;
    for (const match of matches) {
      // matchesObj = [...matchesObj, {match: match[0], start: match.index, end: match.index + match[0].length}];
      let pageObj={};
      if(pageMatchesObj[0] && match.index < pageMatchesObj[0].start) pageObj = {match: pageMatchesObj[0].match, start: pageMatchesObj[0].start, end: pageMatchesObj[0].end, position: pageMatchesObj[0].position};
      for(let i=1;i<pageMatchesObj.length;i++){
        if(match.index > pageMatchesObj[i-1].start && match.index < pageMatchesObj[i].start){
          pageObj = {match: pageMatchesObj[i].match, start: pageMatchesObj[i].start, end: pageMatchesObj[i].end, position: pageMatchesObj[i].position};
          // break;
        }
      };

      let chapterObj={};
      for(let i=0;i<chapterMatchesObj.length-1;i++){
        if(match.index > chapterMatchesObj[i].start && match.index < chapterMatchesObj[i+1].start){
          chapterObj = {match: chapterMatchesObj[i].match, start: chapterMatchesObj[i].start, end: chapterMatchesObj[i].end, position: chapterMatchesObj[i].position};
          // break;
        }
      };
      if(chapterMatchesObj[chapterMatchesObj.length-1] && match.index > chapterMatchesObj[chapterMatchesObj.length-1].start) chapterObj = {match: chapterMatchesObj[chapterMatchesObj.length-1].match, start: chapterMatchesObj[chapterMatchesObj.length-1].start, end: chapterMatchesObj[chapterMatchesObj.length-1].end, position: chapterMatchesObj[chapterMatchesObj.length-1].position};

      let paragraphObj={};
      for(let i=0;i<paragraphMatchesObj.length-1;i++){
        if(match.index > paragraphMatchesObj[i].start && match.index < paragraphMatchesObj[i+1].start){
          paragraphObj = {match: paragraphMatchesObj[i].match, start: paragraphMatchesObj[i].start, end: paragraphMatchesObj[i].end, position: paragraphMatchesObj[i].position};
          // break;
        }
      };
      if(paragraphMatchesObj[paragraphMatchesObj.length-1] && match.index > paragraphMatchesObj[paragraphMatchesObj.length-1].start) paragraphObj = {match: paragraphMatchesObj[paragraphMatchesObj.length-1].match, start: paragraphMatchesObj[paragraphMatchesObj.length-1].start, end: paragraphMatchesObj[paragraphMatchesObj.length-1].end, position: paragraphMatchesObj[paragraphMatchesObj.length-1].position};
      
      // searchType = 'exact';
      if(term && term !== '' && searchType === 'noexact' && searchOffset.value !== '' && parseInt(searchOffset.value) !== 0) {
        let offset = parseInt(searchOffset.value);
        let contentB = contentBefore(pageObj, chapterObj, paragraphObj, offset, 'paragraph', data);
        let contentA = contentAfter(pageObj, chapterObj, paragraphObj, offset, 'paragraph', data);
        let contentAround = contentB + contentA;
        // if(position === 24) {
        //   console.log('contentB\n'+contentB);
        //   console.log(paragraphObj);
        //   console.log('contentA\n'+contentA);
        // }

        let termSplit = term.trim().split(/\s/);
        let termSplit2 = termSplit.filter((item) => item.toLowerCase() !== match[0].toLowerCase());
        // console.log('termSplit');
        // console.log(termSplit);
        // console.log('termSplit2');
        // console.log(termSplit2);
        // console.log(termSplit.length);
        // console.log(termSplit2.length);
        if(termSplit.length !== termSplit2.length){
          let term2 = '';
          if(termSplit2.length !== 0) term2 = termSplit2.join(" ").trim();
          let termRegExp2 = new RegExp(termExp(term2, searchType), "gi");

          if(termSplit.length !== 1){
            let matchesObj2 = [];
            if(term2 && term2.trim() !== '' && termSplit.length !== 0) matchesObj2 = matchAllResult(term2, termRegExp2, searchType, {show: searchOffset.show, value: ''}, contentAround, id, title, data, page_pattern, chapter_pattern, paragraph_pattern, {isStyledTags: null});
            // console.log(match[0]);
            // console.log(term2);
            // console.log(termRegExp2);
            // console.log(matchesObj2);
            if(matchesObj2 && matchesObj2.length > 0) matchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, id: id, title: title, pageObj: pageObj, chapterObj: chapterObj, paragraphObj: paragraphObj});
            // matchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, id: id, title: title, pageObj: pageObj, chapterObj: chapterObj, paragraphObj: paragraphObj});
          }else{
            matchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, id: id, title: title, pageObj: pageObj, chapterObj: chapterObj, paragraphObj: paragraphObj});
          }
        }else{
          matchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, id: id, title: title, pageObj: pageObj, chapterObj: chapterObj, paragraphObj: paragraphObj});
        }
        
      }else{
        matchesObj.push({match: match[0], start: match.index, end: match.index + match[0].length, position: position++, id: id, title: title, pageObj: pageObj, chapterObj: chapterObj, paragraphObj: paragraphObj});
      }
    }
    
    // initials.matches = matchesObj;//recently commented out
    return matchesObj;
  }

  const getContent = (item) => {
    let details = item.details;
    // ### start of reduced by tags
    if(initials.isStyledTags){      
      // let newRegExp = new RegExp("(<c\\d*>[\\s*\\n*]<p\\d*>)|<p\\d*>", "gm");
      let newRegExp = new RegExp("<c\\d*>|<p\\d*>", "gm");
      // let newRegExp = new RegExp("<p\\d*>", "gm");

      if(details){
        details = details.replace(newRegExp, (match, offset, string) => {
          return match.slice(2,match.length-1);
        });
        // details = detailsReduced;
      }
    }
    // ### end of reduced by tags

    return details;
    // return initials.content;
  }

  const getUserSelectedText = () => {
    let txt = getUserSelectedTextLeft();
    // return content.toString().slice(selectionRange[0], selectionRange[1]);

    // if (global.getSelection) {
    //   txt = global.getSelection();
    // }
  }
  const getUserSelectedRange = () => {
    // return selectionRange;
  }
  const getUserSelectedTextLeft = () => {
    let offset = 0;
    // return content.toString().slice(selectionRangeLeft[0]-offset, selectionRangeLeft[1]-offset);
  }
  const getNodeWithSelection = (start, end, containerNode=document.getElementsByClassName("display")[0]) => {
    let txt = '';
    let node = containerNode.firstChild;
    (node.nodeType === 1)?txt = node.innerText:txt = node.textContent;
    // node = node.nextSibling;
    // if(node.nodeType === 1) node = node.nextSibling;
    while(node && txt.length <= start) {
      node = node.nextSibling;
      node.nodeType === 1?txt += node.innerText:txt += node.textContent;
    };
    let nodeLength;
    node.nodeType === 1?nodeLength = node.innerText.length:nodeLength = node.textContent.length;
    let newStart;
    let newEnd;
    newStart = start -(txt.length - nodeLength);
    if(end<txt.length){
      newEnd = end -(txt.length - nodeLength);
    }else{
      newEnd = nodeLength;
    }
    return { node: node, start: newStart, end: newEnd };
  }
  const getAllTextBeforeSelection = (userSelectedText) => {
    //.split("").reverse().join("")
    // starting and ending on the same node will give the same anchorNode and focusNode but truncated at the selection with same offsets
    // console.log(userSelectedText.anchorNode.innerText)
    // console.log(userSelectedText.focusNode.innerText)
    // console.log(userSelectedText.anchorOffset)
    // console.log(userSelectedText.focusOffset)
    let txt = '';
    // (userSelectedText.anchorNode.parentNode.getAttribute('class') !== 'display')?txt = userSelectedText.anchorNode.parentNode.innerText.slice(0,userSelectedText.anchorOffset):txt = userSelectedText.anchorNode.textContent;
    !(userSelectedText.anchorNode.parentNode.className === 'display')?txt = userSelectedText.anchorNode.parentNode.innerText.slice(0,userSelectedText.anchorOffset):txt = userSelectedText.anchorNode.textContent.slice(0,userSelectedText.anchorOffset);
    // if(userSelectedText.anchorNode.parentNode.getAttribute('class') !== 'display'){
    //   txt = userSelectedText.anchorNode.parentNode.innerText.slice(0,userSelectedText.anchorOffset);
    // }else{
    //   txt = userSelectedText.anchorNode.textContent;
    // }
    // userSelectedText.anchorNode.nodeType === 1?txt = userSelectedText.anchorNode.innerText.slice(0,userSelectedText.anchorOffset):txt = userSelectedText.anchorNode.textContent;
    let previousSibling = userSelectedText.anchorNode.previousSibling;
    if(!(userSelectedText.anchorNode.parentNode.className === 'display')) previousSibling = userSelectedText.anchorNode.parentNode.previousSibling;
    while(previousSibling) {
      previousSibling.nodeType === 1?txt += previousSibling.innerText:txt += previousSibling.textContent;
      previousSibling = previousSibling.previousSibling;
    };
    return txt;
  }

  const styleSelected = (range, highlighter, comment) => {
    let bg = React.createElement("Text", {ref: 'user-styled', style: {position: 'relative'}});
    // bg.ref = 'user-styled';
    // console.log(bg)
    // bg.style.position = "relative";
    // bg.style.cursor = "pointer";
    // bg.style.cursor = "help";
    // console.log(range)
    // console.log(global.refDisplay)
    // console.log(global.refDisplayParent)
    if(Object.keys(highlighter).length !== 0){
      if(range.startContainer.nodeType !== 1){
        
        // if(highlighter.backgroundColor) bg.style.backgroundColor = highlighter.backgroundColor;
        // if(highlighter.color) bg.style.color = highlighter.color;
        // if(highlighter.fontSize) bg.style.fontSize = highlighter.fontSize;
        // if(highlighter.fontStyle) bg.style.fontStyle = highlighter.fontStyle;
        // if(highlighter.fontFamily) bg.style.fontFamily = highlighter.fontFamily;
        // if(highlighter.textDecoration) bg.style.textDecoration = highlighter.textDecoration;
        // if(highlighter.textTransform) bg.style.textTransform = highlighter.textTransform;
        
        //empty tooltip (comment) (not required here though)
        // let tooltip = React.createElement("Text", {ref: 'user-tooltip'})
        // tooltip.ref = "user-tooltip"
        // let frag = document.createDocumentFragment()
        // let node = frag.appendChild(document.createTextNode(`${range.toString()}`))
        // node = frag.appendChild(tooltip)
        // range.deleteContents()
        // range.insertNode(frag)
        // range.surroundContents(bg);
        
      }
    };
    
    if(Object.keys(comment).length !== 0){
      //filled tooltip (comment)
      // console.log(range)
      // console.log(range.startContainer.nodeType)
      // if(range.startContainer.nodeType !== 1){
      //   let tooltip = document.createElement("Text")
      //   tooltip.ref = "user-tooltip"
      //   tooltip.innerText = comment.comment
      //   tooltip.style.display = "none"
      //   tooltip.style.position = "absolute"
      //   tooltip.style.backgroundColor = "aqua"
      //   tooltip.style.color = "red"
      //   tooltip.style.borderRadius = "6px"
      //   // tooltip.style.boxShadow = "4px 4px 6px green"
      //   tooltip.style.padding = "8px 8px"
      //   tooltip.style.bottom = "100%"
      //   tooltip.style.left = "0%"
      //   tooltip.style.textAlign = "center"
      //   let frag = document.createDocumentFragment()
      //   let node = frag.appendChild(document.createTextNode(`${range.toString()}`))
      //   node = frag.appendChild(tooltip)
      //   range.deleteContents()
      //   range.insertNode(frag)
      //   bg.addEventListener('mouseenter', (e) => {
      //     e.target.children[0].style.display = 'flex'
      //     // return(<CustomizedTooltips />)
      //   })
      //   bg.addEventListener('mouseleave', (e) => {
      //     e.target.children[0].style.display = 'none'
      //     // return(<CustomizedTooltips />)
      //   })
      //   bg.style.boxShadow = "4px 4px 6px aqua"
      //   range.surroundContents(bg);
      // }else{
      //   range.startContainer.children[0].innerText = comment.comment
      //   range.startContainer.children[0].style.display = 'none'
      //   range.startContainer.children[0].style.position = "absolute"
      //   range.startContainer.children[0].style.backgroundColor = "aqua"
      //   range.startContainer.children[0].style.color = "red"
      //   range.startContainer.children[0].style.borderRadius = "6px"
      //   // range.startContainer.children[0].style.boxShadow = "4px 4px 6px green"
      //   range.startContainer.children[0].style.padding = "8px 8px"
      //   range.startContainer.children[0].style.bottom = "100%"
      //   range.startContainer.children[0].style.left = "0%"
      //   range.startContainer.children[0].style.textAlign = "center"
      //   range.startContainer.addEventListener('mouseenter', (e) => {
      //     e.target.children[0].style.display = 'flex'
      //     // return(<CustomizedTooltips />)
      //   })
      //   range.startContainer.addEventListener('mouseleave', (e) => {
      //     e.target.children[0].style.display = 'none'
      //     // return(<CustomizedTooltips />)
      //   })
      //   range.startContainer.style.boxShadow = "4px 4px 6px aqua"
      // }
    }
  }

  //...
  // console.log('yoooooo');
  // console.log(categories);
  // console.log(notes)
  // console.log(matches);
  // console.log(initials.matches);
  //...code from previously known Layout
  
  // if(!initials.isBack){
  initials.notes[0]?
    listItems = [
      initials.notes[0].map(note => (
        { 
          episode: note.episode,
          index: note.index,
          id: note.id,
          category: note.category,
          name: note.name,
          title: note.title,
          details: note.details,
          date: note.date,
          place: note.place,
          duration: note.duration,
          chapters: note.chapters,
          paragraphs: note.paragraphs,
          pages: notes.pages,
          chapterstaglengths: note.chapterstaglengths,
          paragraphstaglengths: note.paragraphstaglengths,
          pagestaglengths: note.pagestaglengths,
          nongaps: note.nongaps,
          nongapslengths: note.nongapslengths,
          gaps: note.gaps,
          gapslengths: note.gapslengths,
          gapsbreakdown: note.gapsbreakdown,
          gapslengthsbreakdown: note.gapslengthsbreakdown,
          gapsbreakdowntypes: note.gapsbreakdowntypes,
          others: note.others,
          matches: initials.matches.filter(obj => (obj.title === note.title) ? (obj.matches) : (null)),
          icon: 'keyboard-arrow-up',
          // icon: <MaterialIcons name='delete' size={32} />,
          // icon: <LibraryBooksTwoToneIcon style={{ color: '#992222' }} />, 
          // path: '/display/' + global.term + '-' + note.id + '-' + note.position + '?header=' +note.title + '&subheader=' + '&id=' + note.id + '&title=' + note.title + '&date=' + note.date + '&place=' + note.place + '&duration=' + note.duration + '&mainposition=' + note.position + '&term=' + global.term + '&matches=' + JSON.stringify(matches)
          path: '/display/' + global.term + '-' + note.id + '-' + note.position + '?header=' + note.name + '&subheader=' + note.title + '&id=' + note.id + '&name=' + note.name + '&title=' + note.title + '&date=' + note.date + '&place=' + note.place + '&duration=' + note.duration + '&mainposition=' + note.position + '&term=' + global.term
        }
      ))
    ]
  :listItems = [[]];
  // }

  // console.log('listItems');
  // console.log(listItems);
  // console.log(matches);
  // const uniqueNames = [...new Set(listItems[0].map((item) => item.name))];
  // category = [
  //   { 
  //     id: 1,
  //     name: 'Books',
  //     title: 'Books',
  //     details: 'Books',
  //     date: 'Books',
  //     place: 'Books',
  //     duration: 'Books',
  //     matches: []
  //   },
  //   { 
  //     id: 2,
  //     name: 'Booklets',
  //     title: 'Booklets',
  //     details: 'Booklets',
  //     date: 'Booklets',
  //     place: 'Booklets',
  //     duration: 'Booklets',
  //     matches: []
  //   },
  //   { 
  //     id: 3,
  //     name: 'Tracts',
  //     title: 'Tracts',
  //     details: 'Tracts',
  //     date: 'Tracts',
  //     place: 'Tracts',
  //     duration: 'Tracts',
  //     matches: []
  //   }
  // ]
  // const cat = category.map((item, index)=>{
  //   let items = [listItems[0].filter((item2)=>item2.name.toLowerCase().includes(item.name.slice(0,item.name.length-2).toLowerCase()))]
  //   console.log('-------------------------------')
  //   console.log(items)
  //   return items
  // })
  // console.log(cat)
  // items= listItems[0].filter((item2)=>!item2.title.toLowerCase().includes(item.toLowerCase()))
  // const menuItems = [
  //   { 
  //     text: 'Add Book', 
  //     icon: 'keyboard-arrow-up', 
  //     path: '/create?header=Add Book&subheader=' 
  //   },
  //   { 
  //     text: 'Edit Book', 
  //     icon: 'keyboard-arrow-up', 
  //     path: '/?header=Edit Book&subheader=' 
  //   },
  // ];

  // const nestedListData = [
  //   { id: 1, title: 'Node 1', matches: [{title: 'Node 1.1'}, {title: 'Node 1.2'}] },
  //   { id: 2, title: 'Node 2', matches: [{title: 'Node 2.1'}, {title: 'Node 2.2'}] }
  // ];
  // const nestedListData = listItems[0].map(({ id, name, title, details, date, place, duration, matches, icon, path }, index) => ({
  //   id, name, title, details, date, place, duration, matches: matches.length>0?matches[0].matches.map((item) => item):null, path
  // }));
  // const accordianData = [
  //   { 
  //     title: 'Non Veg Biryanis', 
  //     data: 'Biryani also known as biriyani, biriani, birani or briyani, is a mixed rice dish with its origins among the Muslims of the Indian subcontinent. This dish is especially popular throughout the Indian subcontinent, as well as among the diaspora from the region. It is also prepared in other regions such as Iraqi Kurdistan.',
  //   },
  //   { 
  //     title: 'Pizzas',
  //     data: 'Pizza is a savory dish of Italian origin, consisting of a usually round, flattened base of leavened wheat-based dough topped with tomatoes, cheese, and various other ingredients (anchovies, olives, meat, etc.) baked at a high temperature, traditionally in a wood-fired oven. In formal settings, like a restaurant, pizza is eaten with knife and fork, but in casual settings it is cut into wedges to be eaten while held in the hand. Small pizzas are sometimes called pizzettas.'
  //   },
  //   { 
  //     title: 'Drinks',
  //     data: 'A drink (or beverage) is a liquid intended for human consumption. In addition to their basic function of satisfying thirst, drinks play important roles in human culture. Common types of drinks include plain drinking water, milk, coffee, tea, hot chocolate, juice and soft drinks. In addition, alcoholic drinks such as wine, beer, and liquor, which contain the drug ethanol, have been part of human culture for more than 8,000 years.'
  //   },
  //   { 
  //     title: 'Deserts',
  //     data: 'A dessert is typically the sweet course that concludes a meal in the culture of many countries, particularly Western culture. The course usually consists of sweet foods, but may include other items. The word "dessert" originated from the French word desservir "to clear the table" and the negative of the Latin word servire'
  //   },
  // ];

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

    // scrollToIndexCordMain ={};
    // scrollToIndexCordMain2 =[];
    options.position = 0;
    options.view = v;
    setCurrentView(v);
    // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'handleSetCurrentView'});
  }

  const handleSetView = (arg) => {//arg is {type: 'view, chapter, both', viewTo, chapterTo, viewFrom, chapterFrom, params}
    // handleSetPage(screen, { item: item, items: items, options: options, mainposition: mainposition, position: position, searchType: searchType, searchOffset: searchOffset, remote: remote, global: global, initials: initials, enableFormatting: enableFormatting, termExp: termExp, handleIsBack: handleIsBack, handleSetGlobal: handleSetGlobal, handleShowMainAppToolBar:handleShowMainAppToolBar, handleShowSideDrawer: handleShowSideDrawer, matchAllResult: matchAllResult, getUserSelectedText: getUserSelectedText, getNodeWithSelection: getNodeWithSelection, getAllTextBeforeSelection: getAllTextBeforeSelection, styleSelected: styleSelected, displayUri: displayUri, handleSetView: handleSetView, handleSetCurrentView: handleSetCurrentView, appData: appData, appDataAsync: appDataAsync } );
  }

  //...

  //...

  const onLayout = (e) => {
    let { x, y, width, height} = e.nativeEvent.layout;
    initials.deviceWidth = Dimensions.get('window').width;
    initials.deviceHeight = Dimensions.get('window').height;
    // console.log(initials.deviceWidth + ' - ' + initials.deviceHeight);
    // refreshCount = refreshCount + 1;

    let uri = '/display';
    // let uri = '/notes';
    // if(global.id) uri = uri + '/' + global.term + '-' + global.id + '-' + global.position + '?header=' + global.header + '&subheader=' + global.subheader + '&id=' + global.id + '&title=' + global.title + '&term=' + global.term + '&position=' + global.position;
    if(global.id) uri = uri + '/' + global.term + '-' + global.id + '-' + global.position + '?header=' + global.header + '&subheader=' + global.subheader + '&id=' + global.id + '&name=' + global.name + '&title=' + global.title + '&date=' + global.date + '&place=' + global.place + '&duration=' + global.duration + '&mainposition=' + global.mainposition + '&term=' + global.term + '&position=' + global.position;
    // if(global.id) uri = uri + '/' + global.term + '-' + global.id + '-' + global.position + '?header=' + global.header + '&subheader=' + global.subheader + '&id=' + global.id + '&title=' + global.title + '&date=' + global.date + '&place=' + global.place + '&duration=' + global.duration + '&mainposition=' + global.mainposition + '&term=' + global.term + '&matches=' + JSON.stringify(global.matches) + '&position=' + global.position;
    // alert('3 in onLayout function');
    displayUri(uri, {}, {title: '', chapter: -1, paragraph: -1, chapterParagraph: -1, chapterParagraphs: [], view: '', start: 0, end: 0, from: ''}, -1, -1, 'Search2');//item, items, options, mainposition, position, page
    // alert('3 again in onLayout function');
  }

  const search = () => {
    if(!initials.isBack){
      // ------ Start of filter notes to search in the selected notes
      // console.log('searchTermP');
      // console.log(searchTermP);
      // console.log(initials.notes[0]);

      let position = 0;
      let newData;

      // method 1. frontend array way
      let newNotes = [];
      for( let k = 0; k < initials.notes[0].length; k++){
        if(searchTermP.findIndex(v=>v.value.toLowerCase() === initials.notes[0][k].name.toLowerCase()) !== -1) newNotes.push(initials.notes[0][k]);
      }
      newData = [
        newNotes.map(doc => { doc.position = position++; return doc; }) // append position field to the data
      ]
      if(newData[0].length > 0){
        initials.notes[0] = newData[0];
        setNotes(newData[0]);
      }
      setLoading(false);
      
      // // method 2. database way
      // generateUri();
      // // alert(uri)
      // let data;
      // appDataAsync(uri,'','',remote,0)
      // // .then(res => res.json())
      // .then(d => {data = d;
      //   data = JSON.parse(data);
      //   if(Array.isArray(data)){
      //     // data = [data];
      //     let v = [];
      //     data = data.map((value) => {v.push(value); return value;}).join(', ');
      //     data = v;
      //   }

      //   if(Array.isArray(data)){
      //     newData = [
      //       data.map(doc => { doc.position = position++; return doc; }) // append position field to the data
      //     ]
      //     if(newData[0].length > 0){
      //       initials.notes[0] = newData[0];
      //       setNotes(newData[0]);
      //     }
      //     setLoading(false);
      //   }else{
      //     data.position = 0; // append position field to the data
      //     newData = [
      //       [data] 
      //     ]
      //     if(newData[0].length > 0){
      //       initials.notes[0] = newData[0];
      //       setNotes(newData[0]);
      //     }
      //     setLoading(false);
      //   }
      // })
      // .catch(err => {
      //   alert('err:'+err+' dav2 resource: notes');
      // })

      

      // console.log('initials.expandedValues2');
      // console.log(initials.expandedValues2);
      // ------ End of filter notes to search in the selected notes

      // ------ Start of search in the selected notes
      let obj = [];
      // term = "ones anointed | anointed ones";
      let termSplit = term.split(/\s/);

      if(Array.isArray(initials.notes[0])){
        
        if(term){
          let termRegExp = new RegExp(termExp(term, searchType), "gi"); ///(?=.*?\bJoe\b)(?=.*?\bDoe\b).*/gi
          // termRegExp = /\b(longword1|longword2|longword3)\b.*?\b(?!\1\b)((?1))\b.*?\b(?!(?:\1|\2)\b)(?1)\b/gi;
          // termRegExp = /\b(that|is)\b.*?\b(?!\1\b)(?1)\b/gi;
          // termRegExp = /\b(that|is)\b \b(that|is)\b/gi;

          // if(searchType=='noexact'){
          //   let termSplit2 = `(?=.*?\\b${termSplit[0]}\\b)`;
          //   for(let i=1;i<termSplit.length;i++){
          //     termSplit2 = termSplit2 + `(?=.*?\\b${termSplit[i]}\\b)`;
          //   }
          //   termSplit2 = termSplit2 + `.*`;
          //   termRegExp = new RegExp(termSplit2, "gi");
          // }

          // if(searchType=='noexact'){
          //   let termSplit2 = `(?:^|\\s)${termSplit[0]}`;
          //   for(let i=1;i<termSplit.length;i++){
          //     // termSplit2 = termSplit2 + '(?=.*?\\b'+termSplit[i]+'\\b)';
          //     termSplit2 = termSplit2 + `|(?:^|\\s)${termSplit[i]}`;
          //     // termSplit2 = termSplit2 + `\\s(?=.*?\\b${termSplit[i]}\\b)`;
          //   }
          //   // termRegExp = `/` + termSplit2 + `/ig`;
          //   termRegExp = new RegExp(termSplit2, "ig");
          // }

          // alert(termRegExp)
          // console.log(/(?=.*?\bJoe\b)(?=.*?\bDoe\b).*/.test('Doe Joe'))
          for(let i=0;i<initials.notes[0].length;i++){
            // console.log(matchAllResult(/1/g, data[5].details, data[5].title, /\[page\s\d\]/g, /\[c(\d|x)\]/g, /\[p\s\d\]/g));
            let matches = [];
            if(term !== '') matches = matchAllResult(term, termRegExp, searchType, searchOffset, initials.notes[0][i].details, initials.notes[0][i].id, initials.notes[0][i].title, initials.notes[0][i], initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: null} );
            obj.push({ category: initials.notes[0][i].category, id: initials.notes[0][i].id, title: initials.notes[0][i].title, matches: matches });
            // console.log(matches);
            // console.log(termRegExp);
          };
        }else{
          // handleSetGlobal({term: ''});
          // if(term === '') history.push('/');
        }
      }else{

        // alert('davelse'+newData[0]);
        if(term){
          let termRegExp = new RegExp(termExp(term, searchType), "gi");
          // alert(termRegExp)
          // console.log(matchAllResult(/1/g, data[5].details, data[5].title, /\[page\s\d\]/g, /\[c(\d|x)\]/g, /\[p\s\d\]/g));
          let matches = [];
          if(term !== '') matches = matchAllResult(term, termRegExp, searchType, searchOffset, initials.notes[0].details, initials.notes[0].id, initials.notes[0].title, initials.notes[0], initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: null} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
          obj.push({ category: initials.notes[0].category, id: initials.notes[0].id, title: initials.notes[0].title, matches: matches });
        }else{
          // handleSetGlobal({term: ''});
          // if(term === '') history.push('/');
        }
      }

      if(initials.searchTermP.length === 0){
        initials.expandedValues2[1] = initials.notes[0].map(note => {return {index: note.index, id: note.id, name: note.name, title: note.title, category: note.category, open: false}});
        
        let paragraphsMatched = [];
        let chaptersMatched = initials.notes[0].map(v=>{
          let category = initials.categories.filter(c=>c.name.toLowerCase() === v.category.toLowerCase());
          
          let matches = [];
          let a = obj.filter(c=>c.category.toLowerCase() === v.category.toLowerCase() && c.id === v.id);
          if(a && a.length > 0) matches = a[0].matches;
          let chapters = v.chapters.split(',');
          let m = [];
          let total = 0;
          for(let i = 0; i < chapters.length - 1; i++){
            total = 0;
            let mm = [];
            for(let j = 0; j < matches.length; j++){
              if(parseInt(matches[j].start) > parseInt(chapters[i]) && parseInt(matches[j].start) < parseInt(chapters[i + 1])){
                mm.push({index: total, match: matches[j].match, position: j, start: parseInt(matches[j].start), end: parseInt(matches[j].end), open: false});
                total = total + 1;
              }
            }
            if(mm.length > 0){m.push({index: i, matches: mm, open: true})}else{m.push({index: i, matches: mm, open: false})};


            //paragraphsMatched
            let paragraphs = v.paragraphs.split(',');
            let p = [];
            let totalP = 0;
            let pp = [];
            for(let j = 0; j < paragraphs.length; j++){
              if(parseInt(paragraphs[j]) > parseInt(chapters[i]) && parseInt(paragraphs[j]) < parseInt(chapters[i + 1])){
                pp.push({index: totalP, paragraphIndex: j, paragraphStart: parseInt(paragraphs[j]), open: false});
                totalP = totalP + 1;
                
                //paragraphsMatched
                total = 0;
                let mm = [];
                // for(let k = 0; k < matches.length; k++){
                //   console.log('-----------------');
                //   if(parseInt(matches[k].start) > parseInt(paragraphs[j]) && parseInt(matches[k].start) < parseInt(paragraphs[j + 1])){
                //     mm.push({index: total, match: matches[k].match, position: k, start: parseInt(matches[k].start), end: parseInt(matches[k].end), open: true});
                //     total = total + 1;
                //   }
                // }
                if(mm.length > 0){paragraphsMatched.push({chapterIndex: i, index: j, matches: mm, open: true})}else{paragraphsMatched.push({chapterIndex: i, index: j, matches: mm, open: false})};
              }
            }
            p.push(pp);
            // End of paragraphsMatched
            
          }

          // preserve chaptersMatched
          for(let i = 0; i < expandedValues2[4].length; i++){
            if(expandedValues2[4][i].category.toLowerCase() === v.category.toLowerCase()){
              if(expandedValues2[4][i].id === v.id){
                expandedValues2[4][i].chaptersMatched = m;
                expandedValues2[4][i].paragraphsMatched = paragraphsMatched;
              }
            }
          };

          return {categoryId: category[0].id, category: v.category, index: v.index, id: v.id, name: v.name, title: v.title, chaptersMatched: m};
        });

        setExpandedValues2(initials.expandedValues2);
      }else{//initials.searchTermP.length !== 0
        initials.expandedValues2[1] = initials.notes[0].map(note => {return {index: note.index, id: note.id, name: note.name, title: note.title, category: note.category, open: false}});

        let chapterParagraphCount = newData[0].map(v=>{
          let category = initials.categories.filter(c=>c.name.toLowerCase() === v.category.toLowerCase());
          let chapters = v.chapters.split(',');
          let c = [];
          let paragraphs = v.paragraphs.split(',');
          let p = [];
  
          let total = 0;
          for(let i = 0; i < chapters.length - 1; i++){
            // c.push(false);
            c.push({index: i, open: false});
            total = 0;
            let pp = [];
            for(let j = 0; j < paragraphs.length; j++){
              if(parseInt(paragraphs[j]) > parseInt(chapters[i]) && parseInt(paragraphs[j]) < parseInt(chapters[i + 1])){
                pp.push({index: total, paragraphIndex: j, paragraphStart: parseInt(paragraphs[j]), open: false});
                total = total + 1;                
              }
            }
            p.push(pp);
          }
  
          return {categoryId: category[0].id, category: v.category, index: v.index, id: v.id, name: v.name, title: v.title, chapters: c, paragraphs: p};
        });
  
        // compute chapters matched
        let chaptersMatched = newData[0].map(v=>{
          let category = initials.categories.filter(c=>c.name.toLowerCase() === v.category.toLowerCase());
          let matches = [];
          let a = obj.filter(c=>c.category.toLowerCase() === v.category.toLowerCase() && c.id === v.id);
          if(a && a.length > 0) matches = a[0].matches;
          let chapters = v.chapters.split(',');
          let m = [];
          let total = 0;
          for(let i = 0; i < chapters.length - 1; i++){
            total = 0;
            let mm = [];
            for(let j = 0; j < matches.length; j++){
              if(parseInt(matches[j].start) > parseInt(chapters[i]) && parseInt(matches[j].start) < parseInt(chapters[i + 1])){
                mm.push({index: total, match: matches[j].match, position: j, start: parseInt(matches[j].start), end: parseInt(matches[j].end), open: false});
                total = total + 1;
              }
            }
            if(mm.length > 0){m.push({index: i, matches: mm, open: true})}else{m.push({index: i, matches: mm, open: false})};
          }
  
          // preserve chaptersMatched method 1
          // for(let i = 0; i < expandedValues2[4].length; i++){
          //   if(expandedValues2[4][i].category.toLowerCase() === v.category.toLowerCase()){
          //     if(expandedValues2[4][i].id === v.id){
          //       expandedValues2[4][i].chaptersMatched = m;
          //     }
          //   }
          // };
          
          // preserve chaptersMatched method 2
          for(let i = 0; i < chapterParagraphCount.length; i++){
            if(chapterParagraphCount[i].category.toLowerCase() === v.category.toLowerCase()){
              if(chapterParagraphCount[i].id === v.id){
                chapterParagraphCount[i].chaptersMatched = m;
              }
            }
          };
          return {categoryId: category[0].id, category: v.category, index: v.index, id: v.id, name: v.name, title: v.title, chaptersMatched: m};
        });
        initials.expandedValues2[4] = chapterParagraphCount;
        setExpandedValues2(initials.expandedValues2);
      }

      initials.matches = [...obj];
      setMatches([...obj]);
      // ------ End of search in the selected notes
      
      // initials.displayContentChange = initials.displayContentChange + 1;//recently added
    }
  }

  const handleSubmit = (e) => {
    if(initials.term !== e){
    // initials.isBack = false;
    // e.preventDefault();
    // handleSetTerm('preaching');
    handleSetTerm(e);
    // handleSetTerm(e.target.value);
    // console.log(global)
    let uri = '/display';
    // let uri = '/notes';
    // if(global.id) uri = uri + '/' + global.term + '-' + global.id + '-' + global.position + '?header=' + global.header + '&subheader=' + global.subheader + '&id=' + global.id + '&title=' + global.title + '&term=' + global.term + '&position=' + global.position;
    if(global.id) uri = uri + '/' + global.term + '-' + global.id + '-' + global.position + '?header=' + global.header + '&subheader=' + global.subheader + '&id=' + global.id + '&name=' + global.name + '&title=' + global.title + '&date=' + global.date + '&place=' + global.place + '&duration=' + global.duration + '&mainposition=' + global.mainposition + '&term=' + global.term + '&position=' + global.position;
    // if(global.id) uri = uri + '/' + global.term + '-' + global.id + '-' + global.position + '?header=' + global.header + '&subheader=' + global.subheader + '&id=' + global.id + '&title=' + global.title + '&date=' + global.date + '&place=' + global.place + '&duration=' + global.duration + '&mainposition=' + global.mainposition + '&term=' + global.term + '&matches=' + JSON.stringify(global.matches) + '&position=' + global.position;
    // initials.matches = null;
    initials.matches = [];
    displayUri(uri, {}, {title: '', chapter: -1, paragraph: -1, chapterParagraph: -1, chapterParagraphs: [], view: '', start: 0, end: 0, from: ''}, -1, -1, 'Search2');//item, items, options, mainposition, position, page
    }
  }

  const toggleExpand3 = (more, item, items, expanded, number)=>{
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    // setShowItems(!expanded);
    // setExpanded(!expanded);
    if(more){initials.expandedValues2[0][number]=!expanded;}else{if(!searchTermP.length>0 && !item.matches || !item.matches.length>0 || !item.matches[0].matches.length>0) handleSetSearchTermP([{id: item.id, value: item.name}], !expanded?'+':'-'); initials.expandedValues2[1][number]=!expanded;};
    // if(more){expandedValues[0]=!expanded;}else{if(!searchTermP.length>0 && !item.matches) handleSetSearchTermP([{id: item.id, value: item.name}]); expandedValues[1]=!expanded;};
    handleExpandedValues([...initials.expandedValues2]);
    // if(!more) if(!item.matches.length>0) displayUri(item, items, options, mainposition, -1, 'Display2');
  }

  const fetchIndexCord = async () => {
    if(!initials.isBack){
    console.log('indexCord run');
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/indexcord/`,'','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }

      initials.fresh.indexCord = data;
      // alert("fetchIndexCord initials.fresh.indexCord.length: " + initials.fresh.indexCord.length);

      // get unique key values for id, category, chapter, dataCounter, view
      let rec = [];
      for(let i = 0; i < initials.fresh.indexCord.length; i++){
        if(rec.filter(v=>v.id === initials.fresh.indexCord[i].itemId && v.category === initials.fresh.indexCord[i].category && v.chapter === initials.fresh.indexCord[i].chapter && v.dataCounter === initials.fresh.indexCord[i].dataCounter && v.view.toLowerCase() === initials.fresh.indexCord[i].view.toLowerCase()).length === 0){
          rec.push({id: initials.fresh.indexCord[i].itemId, category: initials.fresh.indexCord[i].category, title: initials.fresh.indexCord[i].title, chapter: initials.fresh.indexCord[i].chapter, dataCounter: initials.fresh.indexCord[i].dataCounter, view: initials.fresh.indexCord[i].view});
        }
      }
      for(let i = 0; i < rec.length; i++){
        let indexCord = [];
        if(rec[i].view.toLowerCase() === 'selected'){
          // indexCord = initials.fresh.indexCord.filter(v=>v.view.toLowerCase() === 'selected');
          indexCord = initials.fresh.indexCord.filter(v=>v.itemId === rec[i].id && v.category === rec[i].category && v.chapter === rec[i].chapter && v.dataCounter === rec[i].dataCounter && v.view.toLowerCase() === rec[i].view.toLowerCase());
          for(let i = 0; i < indexCord.length; i++){
            indexCord[i].index = indexCord[i].ind;
            indexCord[i].text = indexCord[i].txt;
            indexCord[i].id = indexCord[i].itemId;
          }
          if(indexCord.length > 1){
            if(initials.scrollToIndexCordSelected2.length === 0){
              initials.scrollToIndexCordSelected2 = [...initials.scrollToIndexCordSelected2, {id: rec[i].id, category: rec[i].category, title: rec[i].title, chapter: rec[i].chapter, dataCounter: rec[i].dataCounter, indexCordSelected2: indexCord}];
            }else{
              initials.scrollToIndexCordSelected2 = [...initials.scrollToIndexCordSelected2.filter(v=>!(v.id === rec[i].id && v.category === rec[i].category && v.chapter === rec[i].chapter && v.dataCounter === rec[i].dataCounter)), {id: rec[i].id, category: rec[i].category, title: rec[i].title, chapter: rec[i].chapter, dataCounter: rec[i].dataCounter, indexCordSelected2: indexCord}];
            }
          }

        }else{
          if(rec[i].view.toLowerCase() === 'matches'){
            indexCord = initials.fresh.indexCord.filter(v=>v.itemId === rec[i].id && v.category === rec[i].category && v.chapter === rec[i].chapter && v.dataCounter === rec[i].dataCounter && v.view.toLowerCase() === rec[i].view.toLowerCase());
            for(let i = 0; i < indexCord.length; i++){
              indexCord[i].index = indexCord[i].ind;
              indexCord[i].text = indexCord[i].txt;
              indexCord[i].id = indexCord[i].itemId;
            }
            if(indexCord.length > 1){
              if(initials.scrollToIndexCordMatches2.length === 0){
                initials.scrollToIndexCordMatches2 = [...initials.scrollToIndexCordMatches2, {id: rec[i].id, category: rec[i].category, title: rec[i].title, chapter: rec[i].chapter, dataCounter: rec[i].dataCounter, indexCordMatches2: indexCord}];
              }else{
                initials.scrollToIndexCordMatches2 = [...initials.scrollToIndexCordMatches2.filter(v=>!(v.id === rec[i].id && v.category === rec[i].category && v.chapter === rec[i].chapter && v.dataCounter === rec[i].dataCounter)), {id: rec[i].id, category: rec[i].category, title: rec[i].title, chapter: rec[i].chapter, dataCounter: rec[i].dataCounter, indexCordMatches2: indexCord}];
              }
            }

          }else{
            if(rec[i].view.toLowerCase() === 'styled'){
              indexCord = initials.fresh.indexCord.filter(v=>v.itemId === rec[i].id && v.category === rec[i].category && v.chapter === rec[i].chapter && v.dataCounter === rec[i].dataCounter && v.view.toLowerCase() === rec[i].view.toLowerCase());
              for(let i = 0; i < indexCord.length; i++){
                indexCord[i].index = indexCord[i].ind;
                indexCord[i].text = indexCord[i].txt;
                indexCord[i].id = indexCord[i].itemId;
              }
              if(indexCord.length > 1){
                if(initials.scrollToIndexCordStyled2.length === 0){
                  initials.scrollToIndexCordStyled2 = [...initials.scrollToIndexCordStyled2, {id: rec[i].id, category: rec[i].category, title: rec[i].title, chapter: rec[i].chapter, dataCounter: rec[i].dataCounter, indexCordStyled2: indexCord}];
                }else{
                  initials.scrollToIndexCordStyled2 = [...initials.scrollToIndexCordStyled2.filter(v=>!(v.id === rec[i].id && v.category === rec[i].category && v.chapter === rec[i].chapter && v.dataCounter === rec[i].dataCounter)), {id: rec[i].id, category: rec[i].category, title: rec[i].title, chapter: rec[i].chapter, dataCounter: rec[i].dataCounter, indexCordStyled2: indexCord}];
                }
              }

            }else{
              if(rec[i].view.toLowerCase() === 'commented'){
                indexCord = initials.fresh.indexCord.filter(v=>v.itemId === rec[i].id && v.category === rec[i].category && v.chapter === rec[i].chapter && v.dataCounter === rec[i].dataCounter && v.view.toLowerCase() === rec[i].view.toLowerCase());
                for(let i = 0; i < indexCord.length; i++){
                  indexCord[i].index = indexCord[i].ind;
                  indexCord[i].text = indexCord[i].txt;
                  indexCord[i].id = indexCord[i].itemId;
                }
                if(indexCord.length > 1){
                  if(initials.scrollToIndexCordCommented2.length === 0){
                    initials.scrollToIndexCordCommented2 = [...initials.scrollToIndexCordCommented2, {id: rec[i].id, category: rec[i].category, title: rec[i].title, chapter: rec[i].chapter, dataCounter: rec[i].dataCounter, indexCordCommented2: indexCord}];
                  }else{
                    initials.scrollToIndexCordCommented2 = [...initials.scrollToIndexCordCommented2.filter(v=>!(v.id === rec[i].id && v.category === rec[i].category && v.chapter === rec[i].chapter && v.dataCounter === rec[i].dataCounter)), {id: rec[i].id, category: rec[i].category, title: rec[i].title, chapter: rec[i].chapter, dataCounter: rec[i].dataCounter, indexCordCommented2: indexCord}];
                  }
                }

              }
            }
          }
        }
      }

    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: indexcord');
    })
    }
  }

  const fetchDataCategories = async () => {
    if(!initials.isBack){
    console.log('categories run');
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/categories/`,'','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      // alert("it came finally:"+data);

      if(!initials.expandedValues2[0].length > 0){
        initials.expandedValues2[0] = data.map(category => false);
        setExpandedValues2(initials.expandedValues2);
      }
      // console.log(expandedValues2);
      // initials.loading.categories = false;

      initials.categories = data;
      setCategories(data);

      // handleSetGlobal({ categories: data });/recently commented out
      // categories = data;
      
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: categories');
    })
    }
    // if(initials.isBack){
    //   if(!initials.expandedValues2[0].length > 0){          
    //     initials.expandedValues2[0] = categories.map(category => false);
    //     setExpandedValues2(initials.expandedValues2);
    //   }
    //   handleSubmit(term2);
    // }

  }

  const fetchData = async () => {
    if(!initials.isBack){
    console.log('notes run');
    generateUri();

    // alert(uri)
    let data;
    appDataAsync(uri,'','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      // alert("it came finally:"+data);
  
      let position = 0;
      let newData;
      let obj = [];
      // term = "ones anointed | anointed ones";
      let termSplit = term.split(/\s/);
      // console.log('.then')
      // console.log(data)
      if(Array.isArray(data)){
        newData = [
          data.map(doc => { doc.position = position++; return doc; }) // append position field to the data
        ]

        // group by category
        let newData2 = newData[0];
        newData[0] = [];
        for(let i = 0; i < initials.categories.length; i++){
          newData[i+1] = newData2.filter(v=>v.category.toLowerCase() === initials.categories[i].name.toLowerCase()).map((v, index)=>{v.index = index; return v;});
          newData[0] = [...newData[0], ...newData[i+1]];
        }

        // let newData2 = newData[0];
        // let newData3 = [];
        // for(let i = 0; i < initials.categories.length; i++){
        //   newData[i+1] = newData2.filter(v=>v.category.toLowerCase() === initials.categories[i].name.toLowerCase()).map((v, index)=>{v.index = index; return v;});
        //   newData3.push(...newData[i+1]);
        // }
        // newData[0] = newData3;

        // for(let i = 0; i < initials.categories.length; i++){
        //   newData[i+1] = newData[0].filter(v=>v.category.toLowerCase() === initials.categories[i].name.toLowerCase()).map((v, index)=>{v.index = index; return v;});
        // }

        initials.notes = newData;
        setNotes(newData);
        // initials.notes = newData[0];
        // setNotes(newData[0]);
        setLoading(false);

        if(term){
          let termRegExp = new RegExp(termExp(term, searchType), "gi"); ///(?=.*?\bJoe\b)(?=.*?\bDoe\b).*/gi
          // termRegExp = /\b(longword1|longword2|longword3)\b.*?\b(?!\1\b)((?1))\b.*?\b(?!(?:\1|\2)\b)(?1)\b/gi;
          // termRegExp = /\b(that|is)\b.*?\b(?!\1\b)(?1)\b/gi;
          // termRegExp = /\b(that|is)\b \b(that|is)\b/gi;
  
          // if(searchType=='noexact'){
          //   let termSplit2 = `(?=.*?\\b${termSplit[0]}\\b)`;
          //   for(let i=1;i<termSplit.length;i++){
          //     termSplit2 = termSplit2 + `(?=.*?\\b${termSplit[i]}\\b)`;
          //   }
          //   termSplit2 = termSplit2 + `.*`;
          //   termRegExp = new RegExp(termSplit2, "gi");
          // }
  
          // if(searchType=='noexact'){
          //   let termSplit2 = `(?:^|\\s)${termSplit[0]}`;
          //   for(let i=1;i<termSplit.length;i++){
          //     // termSplit2 = termSplit2 + '(?=.*?\\b'+termSplit[i]+'\\b)';
          //     termSplit2 = termSplit2 + `|(?:^|\\s)${termSplit[i]}`;
          //     // termSplit2 = termSplit2 + `\\s(?=.*?\\b${termSplit[i]}\\b)`;
          //   }
          //   // termRegExp = `/` + termSplit2 + `/ig`;
          //   termRegExp = new RegExp(termSplit2, "ig");
          // }
  
          // alert(termRegExp)
          // console.log(/(?=.*?\bJoe\b)(?=.*?\bDoe\b).*/.test('Doe Joe'))
          for(let i=0;i<data.length;i++){
            // console.log(matchAllResult(/1/g, data[5].details, data[5].title, /\[page\s\d\]/g, /\[c(\d|x)\]/g, /\[p\s\d\]/g));
            let matches = [];
            if(term !== '') matches = matchAllResult(term, termRegExp, searchType, searchOffset, data[i].details, data[i].id, data[i].title, data[i], initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: null} );
            obj.push({ category: data[i].category, id: data[i].id, title: data[i].title, matches: matches });
            // console.log(matches);
            // console.log(termRegExp);
          };
        }else{
          // handleSetGlobal({term: ''});
          // if(term === '') history.push('/');
        }
      }else{
        data.position = 0; // append position field to the data
        newData = [
          [data] 
        ]
        
        // group by category
        let newData2 = newData[0];
        newData[0] = [];
        for(let i = 0; i < initials.categories.length; i++){
          newData[i+1] = newData2.filter(v=>v.category.toLowerCase() === initials.categories[i].name.toLowerCase()).map((v, index)=>{v.index = index; return v;});
          newData[0] = [...newData[0], ...newData[i+1]];
        }

        initials.notes = newData;
        setNotes(newData);
        // initials.notes = newData[0];
        // setNotes(newData[0]);
        setLoading(false);

        // console.log(data);
        // console.log(initials.notes);
        // alert('davelse'+newData[0]);
        if(term){
          let termRegExp = new RegExp(termExp(term, searchType), "gi");
          // alert(termRegExp)
          // console.log(matchAllResult(/1/g, data[5].details, data[5].title, /\[page\s\d\]/g, /\[c(\d|x)\]/g, /\[p\s\d\]/g));
          let matches = [];
          if(term !== '') matches = matchAllResult(term, termRegExp, searchType, searchOffset, data.details, data.id, data.title, data, initials.pagePattern, initials.chapterPattern, initials.paragraphPattern, {isStyledTags: null} );///\[page(\d+|x)\]/g, /\[c(\d+|x)\]/g, /\[p(\d+|x)\]/g
          obj.push({ category: data.category, id: data.id, title: data.title, matches: matches });
        }else{
          // handleSetGlobal({term: ''});
          // if(term === '') history.push('/');
        }
      }
      
      // let chapterParagraphCount = newData[0].filter(v=>v.category.toLowerCase() === 'books').map(v=>{
      let chapterParagraphCount = newData[0].map(v=>{
        let category = initials.categories.filter(c=>c.name.toLowerCase() === v.category.toLowerCase());
        let chapters = v.chapters.split(',');
        let c = [];
        let paragraphs = v.paragraphs.split(',');
        let p = [];

        // let matches = [];
        // let a = obj.filter(c=>c.category.toLowerCase() === v.category.toLowerCase() && c.id === v.id);
        // if(a && a.length > 0) matches = a[0].matches;
        // let m = [];
        // let totalM = 0;
        // console.log('---------matches');
        // console.log(matches);

        let total = 0;
        for(let i = 0; i < chapters.length - 1; i++){
          // c.push(false);
          c.push({index: i, open: false});
          total = 0;
          let pp = [];
          for(let j = 0; j < paragraphs.length; j++){
            if(parseInt(paragraphs[j]) > parseInt(chapters[i]) && parseInt(paragraphs[j]) < parseInt(chapters[i + 1])){
              pp.push({index: total, paragraphIndex: j, paragraphStart: parseInt(paragraphs[j]), open: false});
              total = total + 1;
              
              // //paragraphsMatched
              // totalM = 0;
              // let mm = [];
              // for(let k = 0; k < matches.length; k++){
              //   if(parseInt(matches[k].start) > parseInt(paragraphs[j]) && parseInt(matches[k].start) < parseInt(paragraphs[j + 1])){
              //     mm.push({index: totalM, match: matches[k].match, position: k, start: parseInt(matches[k].start), end: parseInt(matches[k].end), open: true});
              //     totalM = totalM + 1;
              //   }
              // }
              // if(mm.length > 0){m.push({chapterIndex: i, index: j, matches: mm, open: true})}else{m.push({chapterIndex: i, index: j, matches: mm, open: false})};
              
            }
          }
          p.push(pp);
        }

        return {categoryId: category[0].id, category: v.category, index: v.index, id: v.id, name: v.name, title: v.title, chapters: c, paragraphs: p};
      });
      
      // console.log(newData[0]);
      // console.log('-------chapterParagraphCount-------');
      // console.log(chapterParagraphCount);
      // console.log(initials.categories);

      // compute chapters matched
      let chaptersMatched = newData[0].map(v=>{
        let category = initials.categories.filter(c=>c.name.toLowerCase() === v.category.toLowerCase());
        let matches = [];
        let a = obj.filter(c=>c.category.toLowerCase() === v.category.toLowerCase() && c.id === v.id);
        if(a && a.length > 0) matches = a[0].matches;
        let chapters = v.chapters.split(',');
        let m = [];
        let total = 0;
        for(let i = 0; i < chapters.length - 1; i++){
          total = 0;
          let mm = [];
          for(let j = 0; j < matches.length; j++){
            if(parseInt(matches[j].start) > parseInt(chapters[i]) && parseInt(matches[j].start) < parseInt(chapters[i + 1])){
              mm.push({index: total, match: matches[j].match, position: j, start: parseInt(matches[j].start), end: parseInt(matches[j].end), open: false});
              total = total + 1;
            }
          }
          if(mm.length > 0){m.push({index: i, matches: mm, open: true})}else{m.push({index: i, matches: mm, open: false})};
        }

        // preserve chaptersMatched method 1
        // for(let i = 0; i < expandedValues2[4].length; i++){
        //   if(expandedValues2[4][i].category.toLowerCase() === v.category.toLowerCase()){
        //     if(expandedValues2[4][i].id === v.id){
        //       expandedValues2[4][i].chaptersMatched = m;
        //     }
        //   }
        // };

        // preserve chaptersMatched method 2
        for(let i = 0; i < chapterParagraphCount.length; i++){
          if(chapterParagraphCount[i].category.toLowerCase() === v.category.toLowerCase()){
            if(chapterParagraphCount[i].id === v.id){
              chapterParagraphCount[i].chaptersMatched = m;
            }
          }
        };
        return {categoryId: category[0].id, category: v.category, index: v.index, id: v.id, name: v.name, title: v.title, chaptersMatched: m};
      });
      initials.expandedValues2[4] = chapterParagraphCount;

      if(!initials.expandedValues2[1].length > 0){
        initials.expandedValues2[1] = newData[0].map(note => {return {index: note.index, id: note.id, name: note.name, title: note.title, category: note.category, open: false}});
        setExpandedValues2(initials.expandedValues2);
      }

      // console.log(expandedValues2);
      // console.log(obj)
      // setGlobal({displayContentChange: false});
      // initials.loading.notes = false;

      initials.matches = [...obj];
      setMatches([...obj]);
      
      // initials.displayContentChange = initials.displayContentChange + 1;//recently added
      // handleSetGlobal({});//recently added
    // handleSetGlobal({...global, remote: initials.remote, displayContentChange: global.displayContentChange + 1});//recently commented out

    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: notes');
    })
    }
    // if(initials.isBack){
    //   if(!initials.expandedValues2[1].length > 0){          
    //     initials.expandedValues2[1] = notes.map(note => false);
    //     setExpandedValues2(initials.expandedValues2);
    //   }
    //   handleSubmit(term2);
    // }
  }
  const fetchDataNotesAll = async () => {
    if(!initials.isBack){
    console.log('notesAll run');
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/notes?_sort=id`,'','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      // alert("it came finally:"+data);

      // setCategories(initials.categories);
      // setNotes(initials.notes);
      // setMatches(initials.matches);

      initials.notesAll = data;
      setNotesAll(data);

      // handleSetGlobal({ notesAll: data });//recently commented out
      // initials.loading.notesAll = false;
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: notes all');
    })
    }

  }

  //...code from previously known CustomizedInputBase
  const handleSetSearchTermP = (pattern, action) => {
    // initials.isBack = false;
    // if(!initials.isBack){
    if(action === '='){
      initials.searchTermP = pattern;
      setSearchTermP(pattern);
    }else{
      if(action === '+'){
        initials.searchTermP = searchTermP.length>0 && pattern.length>0?[...searchTermP, pattern[0]]:pattern;
        setSearchTermP(searchTermP.length>0 && pattern.length>0?[...searchTermP, pattern[0]]:pattern);
      }else{
        if(action === '-'){
          initials.searchTermP = searchTermP.length>0 && pattern.length>0?searchTermP.filter(obj => obj.id!==pattern[0].id):[];
          setSearchTermP(searchTermP.length>0 && pattern.length>0?searchTermP.filter(obj => obj.id!==pattern[0].id):[]);
        }else{//action === ''
          if(action === ''){
            initials.notes[0] = initials.notesAll;
            initials.expandedValues2[1] = initials.notes[0].map(note => {return {index: note.index, id: note.id, name: note.name, title: note.title, category: note.category, open: false}});
            
            let chapterParagraphCount = initials.notes[0].map(v=>{
              let category = initials.categories.filter(c=>c.name.toLowerCase() === v.category.toLowerCase());
              let chapters = v.chapters.split(',');
              let c = [];
              let paragraphs = v.paragraphs.split(',');
              let p = [];
      
              let total = 0;
              for(let i = 0; i < chapters.length - 1; i++){
                // c.push(false);
                c.push({index: i, open: false});
                total = 0;
                let pp = [];
                for(let j = 0; j < paragraphs.length; j++){
                  if(parseInt(paragraphs[j]) > parseInt(chapters[i]) && parseInt(paragraphs[j]) < parseInt(chapters[i + 1])){
                    pp.push({index: total, paragraphIndex: j, paragraphStart: parseInt(paragraphs[j]), open: false});
                    total = total + 1;                
                  }
                }
                p.push(pp);
              }
      
              return {categoryId: category[0].id, category: v.category, index: v.index, id: v.id, name: v.name, title: v.title, chapters: c, paragraphs: p};
            });
            initials.expandedValues2[4] = chapterParagraphCount;

            setExpandedValues2(initials.expandedValues2);
            initials.searchTermP = pattern;
            setSearchTermP(pattern);

            initials.matches = [];
            setMatches([]);

            // initials.notes[0]?
            //   listItems = [
            //     initials.notes[0].map(note => (
            //       { 
            //         episode: note.episode,
            //         index: note.index,
            //         id: note.id,
            //         category: note.category,
            //         name: note.name,
            //         title: note.title,
            //         details: note.details,
            //         date: note.date,
            //         place: note.place,
            //         duration: note.duration,
            //         chapters: note.chapters,
            //         paragraphs: note.paragraphs,
            //         pages: notes.pages,
            //         chapterstaglengths: note.chapterstaglengths,
            //         paragraphstaglengths: note.paragraphstaglengths,
            //         pagestaglengths: note.pagestaglengths,
            //         nongaps: note.nongaps,
            //         nongapslengths: note.nongapslengths,
            //         gaps: note.gaps,
            //         gapslengths: note.gapslengths,
            //         gapsbreakdown: note.gapsbreakdown,
            //         gapslengthsbreakdown: note.gapslengthsbreakdown,
            //         gapsbreakdowntypes: note.gapsbreakdowntypes,
            //         others: note.others,
            //         matches: initials.matches.filter(obj => (obj.title === note.title) ? (obj.matches) : (null)),
            //         icon: 'keyboard-arrow-up',
            //         // icon: <MaterialIcons name='delete' size={32} />,
            //         // icon: <LibraryBooksTwoToneIcon style={{ color: '#992222' }} />, 
            //         // path: '/display/' + global.term + '-' + note.id + '-' + note.position + '?header=' +note.title + '&subheader=' + '&id=' + note.id + '&title=' + note.title + '&date=' + note.date + '&place=' + note.place + '&duration=' + note.duration + '&mainposition=' + note.position + '&term=' + global.term + '&matches=' + JSON.stringify(matches)
            //         path: '/display/' + global.term + '-' + note.id + '-' + note.position + '?header=' + note.name + '&subheader=' + note.title + '&id=' + note.id + '&name=' + note.name + '&title=' + note.title + '&date=' + note.date + '&place=' + note.place + '&duration=' + note.duration + '&mainposition=' + note.position + '&term=' + global.term
            //       }
            //     ))
            //   ]
            // :listItems = [[]];
            
            // exportDb();
          }else{
            if(action === 'refresh'){
              // initials.expandedValues2[0] = [];
              // initials.expandedValues2[1] = [];
              initials.expandedValues2[0] = initials.categories.map(category => false);
              initials.expandedValues2[1] = initials.notes[0].map(note => {return {index: note.index, id: note.id, name: note.name, title: note.title, category: note.category, open: false}});
              setExpandedValues2(initials.expandedValues2);
              initials.searchTermP = pattern;
              setSearchTermP(pattern);

              initials.selectText = {reason: '', from: ''};
              initials.rangesSelected2 = [];
              initials.RunViewComponents = [];
              initials.page = 'Search2';
              initials.scrollToIndexCordSelected2 = [];
              initials.scrollToIndexCordMatches2 = [];
              initials.scrollToIndexCordStyled2 = [];
              initials.scrollToIndexCordCommented2 = [];

              initials.refreshCount = initials.refreshCount + 1;
              // importDb();
            }
          }
        }
      }
    }

    // initials.expandedValues2 = [initials.expandedValues2[0], initials.expandedValues2[1], true, true, initials.expandedValues2[4]];
    // initials.expandedValues2 = [[], [], true, true]; //initial default values
    // setExpandedValues2(initials.expandedValues2);
    // initials.expandedValues = [false, false, false, false];// initial default values
    // setExpandedValues(initials.expandedValues);

    handleSetTerm('');
    initials.term2 = '';
    setTerm2('');
    // }

    //Also serves the purpose of a refresh button
    // if(!initials.isBack){
    // initials.isBack = false;
    // fetchDataCategories();
    // fetchData();
    // fetchDataNotesAll();
    // initials.refreshCount = initials.refreshCount + 1;
    // }
    // initials.isBack = true;
  }

  useEffect(() => {//console.log(uri)
    console.log('search useeffect for initial one time');
    // if(!initials.isBack) fetchDataCategories();
    // if(!initials.isBack) fetchData();
    // if(!initials.isBack) fetchDataNotesAll();

    // if(initials.loading.categories) fetchDataCategories();
    // if(initials.loading.notes) fetchData();
    // if(initials.loading.notesAll) fetchDataNotesAll();
    // initials.loading.categories = false;
    // initials.loading.notes = false;
    // initials.loading.notesAll = false;

    // console.log('Search2 useEffect run');
    // fetchDataCategories();
    // fetchData();
    // fetchDataNotesAll();

    // if(!initials.isBack) fetchData();
    // console.log(categories);
    // console.log(notes);
    // console.log(matches);
    // console.log(notesAll);
    if(initials.dataLoad !== 0){
      console.log('search useeffect for initial one time, run');
      if(!initials.isBack){
        console.log('search useeffect for initial one time, actually run due to isBack false');
        
        if(Platform.OS.toString() !== 'web'){
          databaseSetup( {action: 'dataLoad'} );// loaded by initials.refreshCount useEffect after databaseSetup async function completes at which time initials.dataLoad is set to 1
          // importDb();
          //fingobox.com is an alternative serverless database for react native expo apps
          //map,filter,findIndex
        }else{
          // databaseSetup( {action: 'clear'} );
          if(categories.length === 0){
            console.log('categories');
            fetchDataCategories();
            fetchData();
            fetchDataNotesAll();
          }else{
            // if(notes.length === 0 || (term&&term!==''&&initials.matches===null)){
            if(notes.length === 0){
              console.log('notes');
              fetchData();
              fetchDataNotesAll();
            }else{
              if(notesAll.length === 0){
                console.log('notesAll');
                fetchDataNotesAll();
              }
            }
          }
        }

        fetchIndexCord();
      }
    }
    
    initials.dataLoad = 0;
  }, [])//page was a dependency //initials.deviceWidth, initials.deviceHeight

  useEffect(() => {
    console.log('search useeffect dependencies for searchType');
    if(initials.dataLoad !== 0){
      console.log('search useeffect dependencies for searchType, run');
      fetchDataCategories();
      fetchData();
      fetchDataNotesAll();
    }
  }, [searchType])

  useEffect(() => {
    console.log('search useeffect dependencies for searchOffset.value');
    if(initials.dataLoad !== 0){
      console.log('search useeffect dependencies for searchOffset.value, run');
      fetchDataCategories();
      fetchData();
      fetchDataNotesAll();
    }
  }, [searchOffset.value])

  useEffect(() => {
    console.log('search useeffect dependencies for sortBy');
    if(initials.dataLoad !== 0){
      console.log('search useeffect dependencies for sortBy, run');
      fetchDataCategories();
      fetchData();
      fetchDataNotesAll();
    }
  }, [sortBy])

  useEffect(() => {
    console.log('search useeffect dependencies for orderBy');
    if(initials.dataLoad !== 0){
      console.log('search useeffect dependencies for orderBy, run');
      fetchDataCategories();
      fetchData();
      fetchDataNotesAll();
    }
  }, [orderBy])

  useEffect(() => {
    console.log('search useeffect dependencies for remote');
    if(initials.dataLoad !== 0){
      console.log('search useeffect dependencies for remote, run');
      fetchDataCategories();
      fetchData();
      fetchDataNotesAll();
    }
  }, [remote])

  useEffect(() => {
    console.log('search useeffect dependencies for term');
    if(initials.dataLoad !== 0){
      console.log('search useeffect dependencies for term, run');
      search();
    }
  }, [term])

  // useEffect(() => {
  //   console.log('search useeffect dependencies for page');
  // }, [page])

  useEffect(() => {
    console.log('search useeffect dependencies for refreshCount');
    // searchTermP.length>0 || (initials.matches&&initials.matches.length>0)?handleSetSearchTermP([],''):handleSetSearchTermP([],''); // same for the refresh button
    // if(initials.isBack) initials.refreshCount = initials.refreshCount + 1;
    if(initials.dataLoad !== 0){
      console.log('search useeffect dependencies for refreshCount, run');
      if(initials.refreshCount !== 0){
        console.log('search useeffect dependencies for refreshCount, actually run');
        // initials.refreshCount = 0;
        initials.isBack = false;
        fetchDataCategories();
        fetchData();
        fetchDataNotesAll();
        fetchIndexCord();
      }
    };

    initials.dataLoad = 1;
    // initials.refreshCount = initials.refreshCount + 1;
  }, [initials.refreshCount])

  // useEffect(() => {
  //   console.log('search useeffect dependencies for initials.dataLoad');
  //   if(initials.dataLoad !== 0){
  //     if(initials.refreshCount !== 0){

  //     }
  //   };

  // }, [initials.dataLoad])

  const jumpTo = () => {//my own tab function passed into Accordian and then into ChapterCard (not necessary though)
    return;
  };

  let retVal;
  switch(initials.page) {
    case 'Display2':
      retVal = (props) => <Display2 params={params} exportDb={exportDb} importDb={importDb} />
      break;
    default:
      retVal = (props) => (
        <View ref={referenceSearch} style={{ flex: 1, width: '100%', borderTopWidth: 20, borderTopColor: '#000000'}}>
          <View onLayout={(e)=>onLayout(e)} style={{ opacity: 1, zIndex: 1, bottom: 'auto', width: '100%', backgroundColor: '#f6f6f6', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' } }>          
            <Text style={ { width: '100%', textAlign: 'center', backgroundColor: colors.secondary[1], color: colors.primary[1], fontSize: Dimensions.get('window').width < 412?20:30, fontWeight: 'bold' } }>EXPOSITION OF DAMNABLE HERESIES (EODH)</Text>
            {Dimensions.get('window').width < 412?//310
            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between' }}>
              <TouchableOpacity style={ {alignSelf: 'center'} } onPress={()=>handleModalOpen('settings')}><MaterialIcons size={34} color='#999999' name = 'more-vert' /></TouchableOpacity>
              <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', marginVertical: 10 }}>
                {/* <Avatar rounded icon={{ name: 'sort-by-alpha' }} containerStyle={{ marginHorizontal: 5, backgroundColor: '#999999'}} onPress={() => handleSetSortBy('title')} />
                <Avatar rounded icon={{ name: 'date-range' }} containerStyle={{ marginHorizontal: 5, backgroundColor: '#999999'}} onPress={() => handleSetSortBy('date')} />
                <Avatar rounded icon={{ name: 'place' }} containerStyle={{ marginHorizontal: 5, backgroundColor: '#999999'}} onPress={() => handleSetSortBy('place')} />
                <Avatar rounded icon={{ name: 'hourglass-bottom' }} containerStyle={{ marginHorizontal: 5, backgroundColor: '#999999'}} onPress={() => handleSetSortBy('duration')} /> */}

                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('id');}}  onLongPress={() => {initials.isBack = false; handleSetSortBy('name');}}>
                  <Avatar size={60} component={<MaterialIcons size={50} color={colors.primary[9]} name = 'sort-by-alpha' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('date');}}>
                  <Avatar size={60} component={<MaterialIcons size={50} color={colors.primary[9]} name = 'date-range' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('place');}}>
                  <Avatar size={60} component={<MaterialIcons size={50} color={colors.primary[9]} name = 'place' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('duration');}}>
                  <Avatar size={60} component={<MaterialIcons size={50} color={colors.primary[9]} name = 'hourglass-bottom' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
              </View>
            </View>
            :
            Dimensions.get('window').width > 512?
            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between' }}>
              <TouchableOpacity style={ {alignSelf: 'center'} } onPress={()=>handleModalOpen('settings')}><MaterialIcons size={34} color='#999999' name = 'more-vert' /></TouchableOpacity>
              <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', marginVertical: 10 }}>
                {/* <Avatar rounded icon={{ name: 'sort-by-alpha' }} containerStyle={{ marginHorizontal: 5, backgroundColor: '#999999'}} onPress={() => handleSetSortBy('title')} />
                <Avatar rounded icon={{ name: 'date-range' }} containerStyle={{ marginHorizontal: 5, backgroundColor: '#999999'}} onPress={() => handleSetSortBy('date')} />
                <Avatar rounded icon={{ name: 'place' }} containerStyle={{ marginHorizontal: 5, backgroundColor: '#999999'}} onPress={() => handleSetSortBy('place')} />
                <Avatar rounded icon={{ name: 'hourglass-bottom' }} containerStyle={{ marginHorizontal: 5, backgroundColor: '#999999'}} onPress={() => handleSetSortBy('duration')} /> */}

                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('id');}}  onLongPress={() => {initials.isBack = false; handleSetSortBy('name');}}>
                  <Avatar size={90} component={<MaterialIcons size={80} color={colors.primary[9]} name = 'sort-by-alpha' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('date');}}>
                  <Avatar size={90} component={<MaterialIcons size={80} color={colors.primary[9]} name = 'date-range' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('place');}}>
                  <Avatar size={90} component={<MaterialIcons size={80} color={colors.primary[9]} name = 'place' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('duration');}}>
                  <Avatar size={90} component={<MaterialIcons size={80} color={colors.primary[9]} name = 'hourglass-bottom' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
              </View>
            </View>
            :
            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between' }}>
              <TouchableOpacity style={ {alignSelf: 'center'} } onPress={()=>handleModalOpen('settings')}><MaterialIcons size={34} color='#999999' name = 'more-vert' /></TouchableOpacity>
              <ScrollView horizontal={true} showsHorizontalScrollIndicator={true} style={{ flexDirection: 'row', width: '90%', marginVertical: 10 }}>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('id');}}  onLongPress={() => {initials.isBack = false; handleSetSortBy('name');}}>
                  <Avatar size={90} component={<MaterialIcons size={80} color={colors.decor[10]} name = 'sort-by-alpha' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('date');}}>
                  <Avatar size={90} component={<MaterialIcons size={80} color={colors.decor[10]} name = 'date-range' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('place');}}>
                  <Avatar size={90} component={<MaterialIcons size={80} color={colors.decor[10]} name = 'place' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSortBy('duration');}}>
                  <Avatar size={90} component={<MaterialIcons size={80} color={colors.decor[10]} name = 'hourglass-bottom' />} style={{ backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
              </ScrollView>
            </View>
            }
            <View style={{width: '100%', flexDirection: 'row', justifyContent: 'space-between'}}>
              <TouchableOpacity style={ {position: 'absolute', top: 9, left: 8, flex: 1, zIndex: 10, backgroundColor: colors.secondary[9], borderRadius: 50} } onLongPress={() => {initials.isBack = false; handleSetSearchTermP([],'refresh');}} onPress={() => { searchTermP.length>0 || (initials.matches&&initials.matches.length>0)?handleSetSearchTermP([],''):handleSetSearchTermP([],'');}}><Avatar size={40} component={<MaterialIcons style={{display: searchTermP.length>0 || (initials.matches&&initials.matches.length>0)?'flex':'flex'}} size={24} color='#999999' name = {searchTermP.length>0 || (initials.matches&&initials.matches.length>0)?'refresh':'refresh'} />} style={{ marginHorizontal: 1, backgroundColor: colors.secondary[9]}} /></TouchableOpacity>
              {/* <View style={{width: '100%', borderStyle: 'solid', borderWidth: 1, borderColor: '#ffa500', flexDirection: 'row', justifyContent: 'space-between'}}> */}
              <View style={{flex: 10, marginRight: 6}}>
                <TouchableWithoutFeedback accessible={false}>
                {/* <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}> */}
                  <TextInput
                    // inlineImageLeft='search'
                    // inlineImagePadding= {30}
                    style={{...globalStyles.searchInput}}
                    placeholder={searchTermP.length>0?'Search ('+searchTermP.map(rec=>rec.value+', ')+')':'Search here'}
                    placeholderTextColor={'#8a8a8a'}
                    // placeholder={()=><MaterialIcons name='search' size={24} style={{...globalStyles.button, border: 'none'}} onPress={(e)=>handleSubmit(e)} />}
                    // onChangeText={(text)=>{setTerm2(text)}}//expect to work automatically
                    onChangeText={(text)=>{initials.term2 = text; setTerm2(text)}}
                    onSubmitEditing={()=>{initials.isBack = false; handleSubmit(initials.term2);}}
                    // onPressIn={() => setSearchOffset({show: !searchOffset.show, value: searchOffset.value})}
                    // onPressOut={()=>alert('press out')}
                    // onBlur={()=>handleSubmit(term2)}
                    // numberOfLines={1}
                    enterKeyHint="search"
                    value={initials.term2}
                    ref={referenceElement}
                    name="searchTerm"
                    
                  />
                </TouchableWithoutFeedback>
              </View>

              <View style={{position: 'absolute', top: 8, right: 0, flex: 3, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center'}}>
                <TextInput
                  style={{display: searchOffset.show?'flex':'none', width: 30, fontSize: 24, color: colors.primary[9], marginHorizontal: 1, backgroundColor: colors.secondary[9]}}
                  // placeholder={'Offset'}
                  // placeholderTextColor={'#8a8a8a'}
                  onChangeText={(text)=>{ setSearchOffset2(text); }}
                  onBlur={() => { initials.searchOffset = {show: searchOffset.show, value: searchOffset2}; setSearchOffset(initials.searchOffset); }}
                  value={searchOffset2}
                />
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSearchType('noexact');}} onLongPress={() => { initials.isBack = false; initials.searchOffset = {show: !searchOffset.show, value: searchOffset.value}; setSearchOffset(initials.searchOffset); }}>
                  <Avatar size={40} component={<MaterialIcons size={24} color={colors.primary[9]} name = 'search' />} style={{ marginHorizontal: 1, backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => {initials.isBack = false; handleSetSearchType('exact');}}>
                  <Avatar size={40} component={<MaterialIcons size={24} color={colors.primary[9]} name = 'format-quote' /*name = 'sync-alt'*/ />} style={{ marginHorizontal: 1, backgroundColor: colors.secondary[9]}} />
                </TouchableOpacity>
                {/* <TouchableHighlight onPress={()=>handleModalOpen('search-type')}>
                  <MaterialIcons 
                    name='more-vert' 
                    size={24} 
                    style={{ color: '#000000'}}
                    // onPress={() => setModalOpen(!modalOpen)} 
                  />
                </TouchableHighlight> */}
              </View>
            </View>
            {Platform.OS === 'web'?
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: '100%', justifyContent: 'center', alignItems: 'center' }}>
              
              {/* <TouchableOpacity style={ {position: 'absolute', left: 10, backgroundColor: '#e3e3e3'} } onPress={() => {searchTermP.length>0 || (matches&&matches.length>0)?handleSetSearchTermP([],''):handleModalOpen('login');}}><MaterialIcons size={30} color='#999999' name = {searchTermP.length>0 || (matches&&matches.length>0)?'arrow-back':'login'} /></TouchableOpacity> */}
              <MaterialIcons 
                name='add' 
                size={24} 
                style={{...globalStyles.button, backgroundColor: colors.secondary[9]}}
                onPress={() => handleModalOpen('add')}
              />
              <MaterialIcons 
                name='edit' 
                size={24} 
                style={{...globalStyles.button, backgroundColor: colors.secondary[9]}}
                onPress={() => handleModalOpen('edit')} 
              />
              {/* <TouchableOpacity style={ {position: 'absolute', left: 10, backgroundColor: '#e3e3e3', textAlign: 'center'} } onPress={() => handleModalOpen('about')}><Text>Book Search</Text></TouchableOpacity> */}
              {/* <View style={{...globalStyles.checkboxContainer, position: 'absolute', right: 50, backgroundColor: colors.decor[9], textAlign: 'center'}}>
                <BouncyCheckbox
                  isChecked={enableFormatting}
                  onPress={() => handleSetEnableFormatting(!enableFormatting)}
                  // id="paragraphing"
                  style={globalStyles.checkbox}
                />
                <Text style={{...globalStyles.label}}>ETF</Text>
              </View> */}
              {Platform.OS === 'web'?<TouchableOpacity style={ {position: 'absolute', right: 8, marginBottom: 10, backgroundColor: colors.secondary[9]} } onPress={()=>handleModalOpen('settings')}><MaterialIcons size={34} color='#999999' name = 'more-vert' /></TouchableOpacity>:null}
            </View>
            :null}
          </View>
          <ScrollView style={{...globalStyles.container, paddingVertical: 2}}>
            <Modal visible={modalOpen} animationType='slide'>
              {/* <TouchableWithoutFeedback onPress={Keyboard.dismiss}> */}
                <View style={globalStyles.modalContent}>
                  <MaterialIcons 
                    name='close'
                    size={24} 
                    style={{...globalStyles.modalToggle, ...globalStyles.modalClose}} 
                    onPress={() => setModalOpen(false)} 
                  />
                  {/* <ReviewForm addReview={addReview} /> */}
                  {modalAction==='add'?<Create handleCreateMain={handleCreateMain} handleCategory={handleCategory} handleDeleteCategory={handleDeleteCategory} exportDb={exportDb} importDb={importDb} remote={remote} global={global}/>:(modalAction==='edit'?<Notes notes={notes} handleDelete={handleDelete}/>:modalAction==='search-type'?<SearchType notes={notes} notesAll={notesAll} handleSetSearchTermP={handleSetSearchTermP} setModalOpen={setModalOpen} searchTermP={initials.searchTermP} initials={initials} />:modalAction==='settings'?<Settings remote={remote} databaseSetup={databaseSetup} exportDb={exportDb} importDb={importDb} handleSettings={handleSettings} handleSetRemote={handleSetRemote} setModalOpen={setModalOpen} initials={initials} />:modalAction==='login'?<Login users={users} handleLogin={handleLogin} />:<About refReference={refSearch} handleSetGlobal={handleSetGlobal} handleMediaClick={handleMediaClick2} styleSelected={styleSelected} appData={appData} appDataAsync={appDataAsync} />)}
                </View>
              {/* </TouchableWithoutFeedback> */}
            </Modal>
            
            <View style={{ flex: 1, flexDirection: 'row', flexWrap: 'wrap' }}>
              {/* <TextInput
                // inlineImageLeft='search'
                // inlineImagePadding= {30}
                style={{...globalStyles.searchInput}}
                placeholder={searchTermP}
                // placeholder={()=><MaterialIcons name='search' size={24} style={{...globalStyles.button, border: 'none'}} onPress={(e)=>handleSubmit(e)} />}
                onChangeText={(text)=>handleSubmit(text)}
                // onSubmitEditing={(e)=>handleSubmit(e)}
                // onBlur={(text)=>alert(text)}
                value={term}
                ref={referenceElement}
                name="searchTerm"
              /> */}
              {/* <MaterialIcons name='search' size={24} style={{...globalStyles.button, border: 'none'}} onPress={(e)=>handleSubmit(e)} /> */}

              {/* <Search
                ref={referenceElement}
                placeholder={searchTermP}
                onSearch={(e)=>handleSubmit(e)}
                name="searchTerm"
              /> */}
            </View>

            
            <View>
              {categories?categories.map(( item, index ) => (
                <Accordian
                  key={index}
                  jumpTo={props.jumpTo}
                  number={index}
                  item= {item}
                  // items= {listItems[0]}
                  items= {listItems[0].filter((item2)=>item2.category&&item.name?
                    ((item2.category.toString().toLowerCase()===item.name.toLowerCase()))
                    :
                    (item2.name&&item.name?(item2.name.toString().toLowerCase().includes(item.name.toString().toLowerCase().slice(0,item.name.toString().length-2)) && item2.name.toString().length<item.name.toString().length+2):false)
                    )}
                  // items= {listItems[0].filter((item2)=>item2.name&&item.name?(item2.name.toLowerCase().includes(item.name.toLowerCase().slice(0,item.name.length-2)) && item2.name.length<item.name.length+2):false)}
                  options= {{title: '', chapter: -1, paragraph: -1, chapterParagraph: -1, chapterParagraphs: [], view: '', start: 0, end: 0, from: ''}}
                  mainposition= {index}
                  mainpositionParent={-1}
                  more={true}
                  // expandedValues={initials.expandedValues}
                  // expandedValues2={initials.expandedValues2}
                  initials={initials}
                  handleExpandedValues={handleExpandedValues}
                  handleExpandedValues2={handleExpandedValues2}
                  searchTermP={initials.searchTermP}
                  handleSetSearchTermP={handleSetSearchTermP}
                  // data= {details}
                  // matches= {matches}
                  getContent={getContent}
                  displayUri={displayUri}
                  toggleExpand3={toggleExpand3}
                  global={global}
                />
              ))
              :null
              }

              <TouchableOpacity onPress={()=>{ handleModalOpen('about') }} onLongPress={()=>{initials.useSelectionForAll = !initials.useSelectionForAll}}>
                <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'center', backgroundColor: colors.decor[1], borderRadius: 6}}>
                  <View style={{display: 'flex', justifyContent: 'center'}}>
                    <Text style={{display: 'flex', alignSelf: 'center', fontSize: 24, color: colors.decor[5]}}>ABOUT</Text>
                    {/* <Text style={{display: 'flex', alignSelf: 'center', fontSize: 16}}>Pastor Dalton Bruce</Text> */}
                  </View>
                </View>
              </TouchableOpacity>

              { notes.toString()===''?
              <View style={{fontSize: 24, alignItems: 'center'}}>
                <ActivityIndicator animating = {loading} color = '#bc2b78' size = "large" style = {globalStyles.activityIndicator}/>
                {/* <Text style={{fontSize: 20, textAlign: 'center'}}>loading...</Text> */}
                <Text style={{fontSize: 20, textAlign: 'center'}}>pay to continue</Text>
                <Text style={{fontSize: 16, textAlign: 'center'}}>supported by a free tier backend web service with limited access.</Text>
                {/* <Text style={{fontSize: 16, textAlign: 'center'}}>we need your support</Text> */}
                <Text style={{fontSize: 16, textAlign: 'center'}}>david.gogovie@yahoo.com</Text>
              </View>
              :
              null
              }
            </View>
            
          </ScrollView>

          <View style={{display: 'flex', flexDirection: 'row', justifyContent: 'center', borderTopWidth: 1}}>
            <View style={{display: 'flex', justifyContent: 'center'}}>
              <Text style={{display: 'flex', alignSelf: 'center', fontSize: 16}}>Bethel (The House of God)</Text>
              <Text style={{display: 'flex', alignSelf: 'center', fontSize: 16}}>Trinidad, West Indies</Text>
              {/* <Text style={{display: 'flex', alignSelf: 'center', fontSize: 16}}>Pastor Dalton Bruce</Text> */}
            </View>
          </View>

        </View>
      )
  }

  // // const renderScene = SceneMap({
  // //   first: FirstRoute,
  // //   second: SecondRoute,
  // // });
  // const renderScene = ({ route, jumpTo }) => {
  //   switch (route.key) {
  //     case 'first':
  //       return retVal();
  //     case 'second':
  //       return <Text>SecondRoute</Text>;
  //   }
  // };
  // const routes = [
  //   { key: 'first', title: 'First' },
  //   { key: 'second', title: 'Second' },
  // ];
  // const [index, setIndex] = useState(0);


  return (
    initials.retVal = retVal({jumpTo: jumpTo})
    // <View ref={referenceSearch} style={{ flex: 1, width: '100%', borderTopWidth: 20, borderTopColor: '#000000'}}>
    //   <Text>try out tabs</Text>
    //   <TabView
    //     navigationState={{ index, routes }}
    //     renderScene={renderScene}
    //     onIndexChange={setIndex}
    //     initialLayout={{ width: Dimensions.get('window').width }}
    //   />
    // </View>
  )
}

export default Search2
// export default React.memo(Search2)