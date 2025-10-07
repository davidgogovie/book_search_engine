import React, { useEffect, useState } from 'react';
import NoteCard from '../components/NoteCard';

import { StyleSheet, View, Text, ScrollView, PanResponder, TextInput, Button, CheckBox, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';

// let pHeader = document.getElementsByClassName('displayHeader');

export default function Notes({notes, handleDelete}) {
  // let [notes, setNotes] = useState([]);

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

  // useEffect(() => {
  //   fetch('http://localhost:4000/api/workouts/notes/')
  //     .then(res => res.json())
  //     .then(data => {setNotes(data)})
  // }, [])

  // const handleDelete = async (id) => {
  //   await fetch('http://localhost:4000/api/workouts/notes/' + id, {
  //     method: 'DELETE'
  //   })
  //   const newNotes = notes.filter(note => note.id !== id)
  //   setNotes(newNotes)
  // }

  useEffect(() => {
    // pHeader[0].textContent = "Edit/Delete Book";
  }, [])

  return (
    <ScrollView {...panResponder.panHandlers} style={globalStyles.container}>
      <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>Books</Text>
      {notes.map(note => (
        <NoteCard key={note.id} note={note} handleDelete={handleDelete} />
      ))}
    </ScrollView>
  )
}
