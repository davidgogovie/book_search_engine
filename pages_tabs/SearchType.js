import React, { useEffect, useState } from 'react'

import { StyleSheet, View, Text, ScrollView, TextInput, Button, TouchableOpacity, Pressable, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
import BouncyCheckbox from "react-native-bouncy-checkbox";

let increment = 0;

export default function SearchType( {notes, notesAll, handleSetSearchTermP, setModalOpen, searchTermP, initials} ) {  
  let [pattern, setPattern] = useState(searchTermP);

  let arr = pattern;
  const handleClick = (checked, obj) => {
    // for adding multiple
    // if(checked){
    //   arr.push(obj);
    // }else{
    //   arr = arr.filter((rec) => rec.id !==obj.id)
    // }
    // setPattern(arr);
    // console.log(pattern);
    if(checked){
      arr = [obj];
      setPattern([...pattern, obj]);
    }else{
      arr = pattern.filter(item => item.id !== obj.id);
      setPattern(arr);
    }
    increment = increment + 1;
  }
  
  useEffect(() => {
    // pHeader[0].textContent = "Add Book";
  }, [pattern.id, increment])

  return (
    <ScrollView style={{...globalStyles.container}}>
      <Text style={{fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'}}>Narrow Your Search</Text>
      {/* <Text style={{fontSize: 18, backgroundColor: '#e3e3e3', textAlign: 'center'}}>Select where you want to search</Text> */}
      <View style={{flex: 1, flexDirection: 'column'}}>
      {notesAll.map(note => (
        <View key={note.id} style={{...globalStyles.checkboxContainer, backgroundColor: '#f6f6f6', textAlign: 'center'}}>
          <BouncyCheckbox
            isChecked={(arr.filter(rec=>rec.id===note.id)).length>0?true:false}
            // text='All'
            // textStyle={{fontSize: 24}}
            onPress={(checked) => {handleClick(checked, {id: note.id, value: note.name})}}
            size={24}
            fillColor='#52be5b'
            // unfillColor='transparent'
            style={globalStyles.checkbox}
          />
            <View style={{flex: 1, flexDirection: 'row', width: '100%'}}>
              <Text style={{...globalStyles.label, fontSize: 24}}>{note.name}</Text>
              <MaterialIcons 
                name='search' 
                size={24} 
                color='#999999'
                style={{...globalStyles.label, marginHorizontal: 10}}
                // onPress={() => handleModalOpen('search')} 
              />
            </View>
        </View>
        // <NoteCard key={note.id} note={note} handleSetSearchTermP={handleSetSearchTermP} />
      ))}
      <TouchableOpacity onPress={()=>{handleSetSearchTermP(pattern, '='); setModalOpen(false);}}>
        <View style={globalStyles.submitButton}>
            <Text style={{fontSize: 24}}>Ok</Text>
        </View>
      </TouchableOpacity>
      </View>
    </ScrollView>
  )

}