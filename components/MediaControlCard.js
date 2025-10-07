import React, { useEffect, useState } from 'react';

import { ActivityIndicator, StyleSheet, View, ScrollView, SafeAreaView, Text, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { colors } from '../styles/colors';
import { MaterialIcons } from '@expo/vector-icons';

import Slider from '@react-native-community/slider';
import { SelectList } from 'react-native-dropdown-select-list'
import SelectDropdown from 'react-native-select-dropdown'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// import Icon from "react-native-vector-icons/MaterialIcons";
import { Entypo } from "@expo/vector-icons";
import { Menu, MenuProvider, MenuOptions, MenuOption, MenuTrigger } from "react-native-popup-menu";
import { Picker } from '@react-native-picker/picker';
// import { Picker } from 'react-native-form-component';
// import Tts from 'react-native-tts';
// import * as Speech from 'expo-speech';

// const env = require('../env')
import env from '../env';

// let position=0;
// let word="";
// let start = 0;
// let end = 100;
// let ourText;







export default function MediaControlCard({ refReference, content, initials, handleSetGlobal, handleReset, handleMediaClick, getUserSelectedText, getUserSelectedRange, getNodeWithSelection, styleSelected, appData, appDataAsync }) {
    // let [mode, setMode] = useState('');
    // let [displayContentChange, setDisplayContentChange] = useState(global.displayContentChange);
    // let [displayNode, setDisplayNode] = useState(document.getElementsByClassName("display"));

    let [modalOpen, setModalOpen] = useState(false);
    let [sliderValueVoice, setSliderValueVoice] = useState(initials.media.voice);
    let [sliderValueRate, setSliderValueRate] = useState(initials.media.rate);

    const [selected, setSelected] = React.useState("");
  
    const data = [
        {key:'1', value:'Mobiles', disabled:true},
        {key:'2', value:'Appliances'},
        {key:'3', value:'Cameras'},
        {key:'4', value:'Computers', disabled:true},
        {key:'5', value:'Vegetables'},
        {key:'6', value:'Diary Products'},
        {key:'7', value:'Drinks'},
    ]

    const emojisWithIcons = [
        {title: 'happy', icon: 'emoticon-happy-outline'},
        {title: 'cool', icon: 'emoticon-cool-outline'},
        {title: 'lol', icon: 'emoticon-lol-outline'},
        {title: 'sad', icon: 'emoticon-sad-outline'},
        {title: 'cry', icon: 'emoticon-cry-outline'},
        {title: 'angry', icon: 'emoticon-angry-outline'},
        {title: 'confused', icon: 'emoticon-confused-outline'},
        {title: 'excited', icon: 'emoticon-excited-outline'},
        {title: 'kiss', icon: 'emoticon-kiss-outline'},
        {title: 'devil', icon: 'emoticon-devil-outline'},
        {title: 'dead', icon: 'emoticon-dead-outline'},
        {title: 'wink', icon: 'emoticon-wink-outline'},
        {title: 'sick', icon: 'emoticon-sick-outline'},
        {title: 'frown', icon: 'emoticon-frown-outline'},
    ];

    // let p = document.getElementsByClassName("display");
    // let userSelectedText = getUserSelectedText();
    // if(!userSelectedText.toString()){
    //   if(global.textToSpeech && global.textToSpeech[0]){
    //     position = 0;
    //     word = global.textToSpeech[0].word;
    //     start = global.textToSpeech[0].start + global.textToSpeech[0].position;
    //     end = global.textToSpeech[0].start + global.textToSpeech[0].position + 100;
    //     if(p && p[0]) ourText = p[0].innerText.slice(start,end);
    //   }else{
    //     if(p && p[0]) ourText = p[0].innerText.slice(start,end);
    //   }
    // }else{
    //   position = 0;
    //   word = "";
    //   start = userSelectedText.anchorOffset;
    //   end = userSelectedText.focusOffset;
    //   ourText = userSelectedText.toString();
    // }

    //CRUD operations
    // const removeTextToSpeech = (id) => {
    //     if(Array.isArray(id)){
    //         fetch(`${env.url_local_server}/api/workouts/texttospeech?id=` + id, {
    //         method: 'DELETE'
    //         })
    //         const newTextToSpeech = global.textToSpeech.filter(textToSpeech => !id.includes(textToSpeech.id))
    //         handleSetGlobal({ textToSpeech: newTextToSpeech });
    //     }else{
    //         fetch(`${env.url_local_server}/api/workouts/texttospeech/` + id, {
    //         method: 'DELETE'
    //         })
    //         const newTextToSpeech = global.textToSpeech.filter(textToSpeech => textToSpeech.id != id)
    //         handleSetGlobal({ textToSpeech: newTextToSpeech });
    //     }
    //     // console.log(global);
    // }
    // const saveTextToSpeech = (obj) => {
    // fetch(`${env.url_local_server}/api/workouts/texttospeech/`, {
    //     method: 'POST',
    //     headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
    //     body: JSON.stringify(obj)
    //     })
    //     .then(res => res.json())
    //     .then(data => {
    //     handleSetGlobal({ textToSpeech: [...global.textToSpeech, data] });
    //     // console.log(global);
    //     })
    //     .catch(err => console.log(err))
    // }

    // const handleClick = (e, modeUser) => {    
    //     // if('speechSynthesis' in window){
    //         // console.log("Web Speech API supported!")
    //         // return;
            
    //         Speech.speak(modeUser);
    //         // const synth = require('react-native-speech');
    //         // const synth = window.speechSynthesis
    //         console.log(modeUser);
    //         if(modeUser == 'play'){
    //         if(mode != 'pause'){
    //             let p = content
    //             let userSelectedText = getUserSelectedText();
    //             if(!userSelectedText.toString()){
    //             if(global.textToSpeech && global.textToSpeech[0]){
    //                 position = 0;
    //                 word = global.textToSpeech[0].word;
    //                 start = global.textToSpeech[0].start + global.textToSpeech[0].position;
    //                 end = global.textToSpeech[0].start + global.textToSpeech[0].position + 100;
    //                 ourText = p.slice(start,)
    //             }else{
    //                 ourText = p.slice(start,)
    //             }
    //             }else{
    //             position = 0;
    //             word = "";
    //             start = getUserSelectedRange[0];
    //             end = getUserSelectedRange[1];
    //             ourText = userSelectedText.toString();
    //             }
    //             // console.log("position: " + position);
    //             // console.log("word: " + word);
    //             // console.log("start: " + start);
    //             // console.log("end: " + end);
    //             // console.log("ourText: " + ourText);

    //             // let voices = speechSynthesis.getVoices()
    //             // let utterThis = new SpeechSynthesisUtterance(ourText)
    //             // utterThis.lang = 'en-UK'
    //             // utterThis.rate = 1
    //             // utterThis.volume = 1
    //             // utterThis.pitch = 1
    //             // utterThis.voice = voices[1]
    //             // // utterThis.addEventListener('boundary', (event) => {
    //             // //   console.log(`${event.name} boundary reached after ${event.elapsedTime} seconds.`);
    //             // // });
    //             // utterThis.onboundary = function(e){
    //             // // console.log(utterThis.text.slice(e.charIndex,e.charIndex+e.charLength))
    //             // position = position + e.charIndex;
    //             // word = e.target.text.toString().slice(e.charIndex,e.charIndex+e.charLength);
    //             // // console.log(currentWord);
    //             // // console.log(position);

    //             // //code to highlight whiles speaking
    //             // let nodeWithSelectionObj = getNodeWithSelection(e.charIndex, e.charIndex+e.charLength);
    //             // // console.log(nodeWithSelectionObj)
    //             // let range = new Range();
    //             // range.setStart(nodeWithSelectionObj.node, nodeWithSelectionObj.start);
    //             // range.setEnd(nodeWithSelectionObj.node, nodeWithSelectionObj.end);
    //             // styleSelected(range, {backgroundColor: 'orange'}, {});
                
    //             // // // code to scroll
    //             // // // console.log(sObj.matches)
    //             // // if(sObj.matches && sObj.matches.length > 0){
    //             // //   const matchesObj = JSON.parse(sObj.matches);
    //             // //   const matchObj1 = matchesObj[sObj.mainposition];
    //             // //   // console.log(matchObj1);
    //             // //   if(matchObj1){
    //             // //     const matchObj2 = matchObj1.matches[sObj.position];
    //             // //     // console.log(matchObj2);
    //             // //     let newRange = getRange(p, matchObj2.match, matchObj2.start, matchObj2.end);
    //             // //     // let newRange = getRange(p, 'preaching', 96326, 96335);
    //             // //     // let newRange = getRange(p, 'preaching', 47612, 47621);
    //             // //     // let newRange = getRange(p, 'preaching', 133886, 133895);
    //             // //     // window.scrollTo(newRange.getBoundingClientRect().left, newRange.getBoundingClientRect().top)
    //             // //     window.scrollTo(window.scrollX + newRange.getBoundingClientRect().left - 400, window.scrollY + newRange.getBoundingClientRect().top - 60)

    //             // //     // // document.getElementsByTagName('h2')[3].scrollIntoView({ behavior: 'smooth' }); // { behavior: "smooth", block: "start", inline: "nearest" }
    //             // //     // // document.elementFromPoint(x, y)
    //             // //     // //window.scrollX/window.scrollY/window.scrollTop/window.scrollLeft to get the current scroll
    //             // //     // //scrollBy(x,y) scrolls the page relative to the current scroll position
    //             // //     // //scrollTo(x,y) scrools the page absolute to the document root
    //             // //     // //elem.scrollIntoView(top) scrolls the page to make elem visible where top is boolean true or false
    //             // //     // //document.body.style.overflow = "hidden" makes the document unscrollable
    //             // //     // //elem.getBoundingClientRect()  returns position of elem relative to the viewport of thw window
    //             // //   }
    //             // // }
    //             // }

    //             Speech.speak(ourText)
    //             // synth.stop()//this one is supposed to be used on speach recognition not speach synthesis
    //             // synth.pause()
    //             // synth.resume()
    //             // synth.cancel()

    //             // ourText = "Hey there what's up!!!!"
    //             // utterThis = new SpeechSynthesisUtterance(ourText)
    //             // synth.speak(utterThis)
    //         }else{
    //             Speech.resume()
    //         }
    //         }else{
    //         // console.log("position: " + position);
    //         // console.log("word: " + word);
    //         // console.log("start: " + start)
    //         // console.log("end: " + end)
    //         // console.log("ourText: " + ourText)
    //         if(modeUser == 'reset'){
    //             if(global.title) removeTextToSpeech(global.textToSpeech.map(obj => obj.id));
    //         }else{
    //             if(modeUser == 'pause'){
    //                 Speech.pause()
    //                 // if(global.title) saveTextToSpeech({title: global.title, start: start, end: end, position: position, word: word});
    //                 // // console.log("word: "+ word);
    //                 // // console.log("position: "+ position);
    //             }else{
    //                 if(modeUser == 'stop'){
    //                     Speech.stop()
    //                     // Speech.cancel()
    //                     // if(global.title) saveTextToSpeech({title: global.title, start: start, end: end, position: position, word: word});
    //                     // // console.log("word: "+ word);
    //                     // // console.log("position: "+ position);
    //                 }else{
    //                     console.log(modeUser)
    //                 }
    //             }
    //         }
    //         }
    //         setMode(modeUser);
    //     // }else{
    //     //     console.log("Web Speech API not supported :-(")
    //     // }
    // }

    // useEffect(async () => {
    //   // alert(displayNode);
    //   // alert(document.getElementsByClassName("display")[0].innerText);
    //   // setDisplayNode(document.getElementsByClassName("display"));
    //   // await fetch(`${env.url_local_server}/api/workouts/texttospeech/`)
    //   //   .then(res => res.json())
    //   //   .then(data => {
    //   //     setTextToSpeech(data);
    //   //   })
    //   //   .catch(err => {
    //   //     console.log('err:'+err.error);
    //   //   })
    // }, [global])

    const returnVal = () => {
        if(mode == "play") {
            return(
            <div className={classes.controls}>
                <IconButton aria-label="previous" onClick={(e)=>handleClick(e, theme.direction === 'rtl' ?'next':'previous')}>
                {theme.direction === 'rtl' ? <SkipNextIcon /> : <SkipPreviousIcon />}
                </IconButton>
                <IconButton aria-label="stop" onClick={(e)=>handleClick(e, 'stop')}>
                <StopIcon className={classes.playIcon} />
                </IconButton>
                <IconButton aria-label="pause" onClick={(e)=>handleClick(e, 'pause')}>
                <PauseIcon className={classes.playIcon} />
                </IconButton>
                <IconButton aria-label="next" onClick={(e)=>handleClick(e, theme.direction === 'rtl' ?'previous':'next')}>
                {theme.direction === 'rtl' ? <SkipPreviousIcon /> : <SkipNextIcon />}
                </IconButton>
            </div>
            )
        }else{
            if(mode == "stop" || mode == "pause" || mode == "reset" || mode == "") {
                return(
                    <div className={classes.controls}>
                    <IconButton aria-label="previous" onClick={(e)=>handleClick(e, theme.direction === 'rtl' ?'next':'previous')}>
                        {theme.direction === 'rtl' ? <SkipNextIcon /> : <SkipPreviousIcon />}
                    </IconButton>
                    <IconButton aria-label="reset" onClick={(e)=>handleClick(e, 'reset')}>
                        <RestoreIcon className={classes.playIcon} />
                    </IconButton>
                    <IconButton aria-label="play" onClick={(e)=>handleClick(e, 'play')}>
                        <PlayArrowIcon className={classes.playIcon} />
                    </IconButton>
                    <IconButton aria-label="next" onClick={(e)=>handleClick(e, theme.direction === 'rtl' ?'previous':'next')}>
                        {theme.direction === 'rtl' ? <SkipPreviousIcon /> : <SkipNextIcon />}
                    </IconButton>
                    </div>
                )
            }
        }
    }
    
    return(
        // {returnVal()}
        <View style={{...globalStyles.appBottomBar, backgroundColor: '#e3e3e3', flexDirection: 'row', justifyContent: 'space-between'}}>
            <Modal visible={modalOpen} animationType='slide'>
                <View style={globalStyles.modalContent}>
                    <MaterialIcons 
                        name='close'
                        size={24} 
                        style={{...globalStyles.modalToggle, ...globalStyles.modalClose}} 
                        onPress={() => { handleReset('voice', sliderValueVoice, ''); handleReset('rate', sliderValueRate, ''); setModalOpen(!modalOpen); }}
                    />
                    
                    <View style={{marginBottom: 30}}>
                        <Text style={{...globalStyles.input, marginHorizontal: 4}}>{sliderValueVoice===2?'Voice: ' + sliderValueVoice:'Voice: ' + sliderValueVoice}</Text>
                        <Slider
                            style={{width: '90%', alignSelf: 'center'}}
                            minimumValue={0}
                            maximumValue={2}
                            step={1}
                            value={modalOpen?initials.media.voice:1}
                            onValueChange={(value) => {setSliderValueVoice(value); }}
                            // lowerLimit={0}
                            minimumTrackTintColor={colors.decor[14]}
                            maximumTrackTintColor={colors.decor[6]}
                            // minimumTrackTintColor="#FFFFFF"
                            // maximumTrackTintColor="#000000"
                        />
                    </View>

                    <View style={{marginBottom: 30}}>
                        <Text style={{...globalStyles.input, marginHorizontal: 4}}>{'Rate/Speed: ' + sliderValueRate}</Text>
                        <Slider
                            style={{width: '90%', alignSelf: 'center'}}
                            minimumValue={0}
                            maximumValue={1}
                            step={0.2}
                            onValueChange={(value) => {setSliderValueRate(value); }}
                            value={modalOpen?initials.media.rate:1}
                            minimumTrackTintColor={colors.decor[14]}
                            maximumTrackTintColor={colors.decor[6]}
                            // minimumTrackTintColor="#FFFFFF"
                            // maximumTrackTintColor="#000000"
                        />
                    </View>

                    {/* <SelectList 
                        setSelected={(val) => setSelected(val)} 
                        data={data} 
                        save="value"
                        search={false}
                        maxHeight={200}
                    /> */}

                    {/* <SelectDropdown
                        data={emojisWithIcons}
                        onSelect={(selectedItem, index) => {
                        console.log(selectedItem, index);
                        }}
                        renderButton={(selectedItem, isOpened) => {
                        return (
                            <View style={styles.dropdownButtonStyle}>
                            {selectedItem && (
                                <Icon name={selectedItem.icon} style={styles.dropdownButtonIconStyle} />
                            )}
                            <Text style={styles.dropdownButtonTxtStyle}>
                                {(selectedItem && selectedItem.title) || 'Select your mood'}
                            </Text>
                            <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
                            </View>
                        );
                        }}
                        renderItem={(item, index, isSelected) => {
                        return (
                            <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#D2D9DF'})}}>
                            <Icon name={item.icon} style={styles.dropdownItemIconStyle} />
                            <Text style={styles.dropdownItemTxtStyle}>{item.title}</Text>
                            </View>
                        );
                        }}
                        showsVerticalScrollIndicator={false}
                        dropdownStyle={styles.dropdownMenuStyle}
                    /> */}


                    {/* <TouchableOpacity onPress={()=>{handleReset('voice', sliderValueVoice, ''); handleReset('rate', sliderValueRate, ''); setModalOpen(!modalOpen);}}>
                        <View style={{...globalStyles.submitButton, width: '25%', backgroundColor: colors.decor[4], zIndex: -1}}>
                            <Text style={{fontSize: 24, color: colors.primary[0]}}>Ok</Text>
                        </View>
                    </TouchableOpacity> */}
                </View>
            </Modal>
            {/* <Text>Media</Text> */}
            <View style={{backgroundColor: '#e3e3e3', flexDirection: 'row', justifyContent: 'space-between'}}>
            {/* <TouchableOpacity>
                <MaterialIcons 
                    name='replay'
                    style={{...globalStyles.appBarButton, color: '#999999'}}
                    size={34}
                    onPress={(e)=>handleMediaClick(e, 'reset', '', content)}
                />
            </TouchableOpacity> */}
            <TouchableOpacity onPress={(e)=>{setModalOpen(!modalOpen); /*modalOpen = !modalOpen;*/ }} >
            <MaterialIcons 
                name='more-vert'
                style={{...globalStyles.appBarButton, color: '#999999'}}
                size={34}
                // onPress={(e)=>handleMediaClick(e, 'settings', 'voice', content)}
            />
            </TouchableOpacity>
            <TouchableOpacity>
                <MaterialIcons 
                    name='play-arrow'
                    style={{...globalStyles.appBarButton, color: '#999999'}}
                    size={34}
                    onPress={(e)=>handleMediaClick(e, 'play', '', content)} 
                />
            </TouchableOpacity>
            <TouchableOpacity>
                <MaterialIcons 
                    name='pause'
                    style={{...globalStyles.appBarButton, color: '#999999'}}
                    size={34}
                    onPress={(e)=>handleMediaClick(e, 'pause', '', content)} 
                />
            </TouchableOpacity>
            <TouchableOpacity>
                <MaterialIcons 
                    name='stop'
                    style={{...globalStyles.appBarButton, color: '#999999'}}
                    size={34}
                    onPress={(e)=>handleMediaClick(e, 'stop', '', content)} 
                />
            </TouchableOpacity>
            </View>
            {/* <TouchableOpacity onPress={(e)=>{setModalOpen(!modalOpen); handleMediaClick(e, 'settings', 'voice', content);}} onLongPress={(e)=>handleMediaClick(e, 'settings', 'rate', content)}> */}
            <TouchableOpacity onPress={(e)=>{setModalOpen(!modalOpen); /*modalOpen = !modalOpen;*/ }} >
            <MaterialIcons 
                name='more-vert'
                style={{...globalStyles.appBarButton, color: '#999999'}}
                size={34}
                // onPress={(e)=>handleMediaClick(e, 'settings', 'voice', content)}
            />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    dropdownButtonStyle: {
      width: '100%',
      height: 50,
      backgroundColor: '#E9ECEF',
      borderRadius: 12,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 12,
    },
    dropdownButtonTxtStyle: {
      flex: 1,
      fontSize: 18,
      fontWeight: '500',
      color: '#151E26',
    },
    dropdownButtonArrowStyle: {
      fontSize: 28,
    },
    dropdownButtonIconStyle: {
      fontSize: 28,
      marginRight: 8,
    },
    dropdownMenuStyle: {
      backgroundColor: '#E9ECEF',
      borderRadius: 8,
    },
    dropdownItemStyle: {
      width: '100%',
      flexDirection: 'row',
      paddingHorizontal: 12,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 8,
    },
    dropdownItemTxtStyle: {
      flex: 1,
      fontSize: 18,
      fontWeight: '500',
      color: '#151E26',
    },
    dropdownItemIconStyle: {
      fontSize: 28,
      marginRight: 8,
    },
  });