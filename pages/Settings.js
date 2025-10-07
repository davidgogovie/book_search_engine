import React, { useEffect, useState } from 'react'

import { StyleSheet, View, Text, ScrollView, TextInput, Button, TouchableOpacity, Pressable, FlatList, Modal,
  TouchableWithoutFeedback, Platform, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
import BouncyCheckbox from "react-native-bouncy-checkbox";

export default function Settings( {remote, databaseSetup, exportDb, importDb, handleSettings, handleSetRemote, setModalOpen, initials} ) {  
  const handleClick = (checked, option) => {
    // handleSetRemote(checked);
    handleSettings(checked, option);
    setModalOpen(false);
    // if(checked){
    //   arr = [obj];
    //   setPattern([...pattern, obj]);
    // }else{
    //   arr = pattern.filter(item => item.id !== obj.id);
    //   setPattern(arr);
    // }
    // increment = increment + 1;
  }
  
  useEffect(() => {
    // pHeader[0].textContent = "Add Book";
  }, [])

  return (
    <ScrollView style={{...globalStyles.container}}>
      <Text style={{fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'}}>Settings</Text>
      {/* <Text style={{fontSize: 18, backgroundColor: '#e3e3e3', textAlign: 'center'}}>Select where you want to search</Text> */}
      <View style={{flex: 1, flexDirection: 'column'}}>
        {Platform.OS === 'web'?
          <View>
            <View style={{...globalStyles.checkboxContainer, backgroundColor: '#f6f6f6', textAlign: 'center'}}>
              <BouncyCheckbox
                // isChecked={remote?true:false}
                isChecked={remote}
                // text='All'
                // textStyle={{fontSize: 24}}
                onPress={(checked) => {handleClick(checked, 'remote');}}
                size={24}
                fillColor='#52be5b'
                // unfillColor='transparent'
                style={globalStyles.checkbox}
              />
                <View style={{flex: 1, flexDirection: 'row', width: '100%'}}>
                  <Text style={{...globalStyles.label, fontSize: 24}}>Connect remotely</Text>
                </View>
            </View>
            <View style={{...globalStyles.checkboxContainer, backgroundColor: '#f6f6f6', textAlign: 'center'}}>
              <BouncyCheckbox
                // isChecked={remote?false:true}
                isChecked={!remote}
                // text='All'
                // textStyle={{fontSize: 24}}
                onPress={(checked) => {handleClick(checked, 'local');}}
                size={24}
                fillColor='#52be5b'
                // unfillColor='transparent'
                style={globalStyles.checkbox}
              />
                <View style={{flex: 1, flexDirection: 'row', width: '100%'}}>
                  <Text style={{...globalStyles.label, fontSize: 24}}>Connect locally</Text>
                </View>
            </View>
            <View style={{...globalStyles.checkboxContainer, justifyContent: 'center', backgroundColor: '#f6f6f6', textAlign: 'center'}}>
              {/* <BouncyCheckbox
                isChecked={false}
                // text='All'
                // textStyle={{fontSize: 24}}
                onPress={(checked) => {handleClick(checked, 'refresh');}}
                size={34}
                fillColor='#52be5b'
                // unfillColor='transparent'
                style={globalStyles.checkbox}
              /> */}
                <TouchableOpacity onPress={()=>handleClick(true, 'refresh')}>
                  <View style={{flex: 1, flexDirection: 'column', width: '100%'}}>
                    <MaterialIcons 
                      name='refresh' 
                      size={64} 
                      // style={{...styles.title}}
                      // onPress={() => setModalOpen(true)} 
                    />
                    <Text style={{...globalStyles.label, fontSize: 24}}>Refresh</Text>
                  </View>
                </TouchableOpacity>
            </View>
          </View>
        :
        null
        }
        <Button style={{marginBottom: 10}} title='Expot Database' onPress={()=>{setModalOpen(false); exportDb(); }} />
        <View style={{marginVertical : 10}}></View>
        <Button style={{marginBottom: 10}} title='Import Database' onPress={()=>{setModalOpen(false); importDb(); }} />
        <View style={{marginVertical : 10}}></View>
        <Button style={{marginBottom: 10}} title='Clear Database' onPress={()=>{setModalOpen(false); databaseSetup({action: 'clear'}); }} />
        <View style={{marginVertical : 10}}></View>
        <Button style={{marginBottom: 10}} title='Clear indexcord Readings' onPress={()=>{setModalOpen(false); databaseSetup({action: 'clearindexcord'}); }} />
      </View>
    </ScrollView>
  )

}