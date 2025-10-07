import React, { useEffect, useState } from 'react'

import { StyleSheet, View, Text, ScrollView, TextInput, Button, TouchableOpacity, Pressable, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
// import CheckBox from '@react-native-community/checkbox';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import AnimatedCheckbox from 'react-native-checkbox-reanimated'
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { Formik } from 'formik';
import * as yup from 'yup';

// const env = require('../env')
import env from '../env'

let refView;
let refTitle;
let refDetails;

const referenceView = (element) => {
  // element.innerText="gogovie";
  // console.log(element);
  refView = element;
};
const referenceTitle = (element) => {
  refTitle = element;
};
const referenceDetails = (element) => {
  refDetails = element;
};

const getDetails = (extractedText, filename) => {
  const form = refView;
  const title = refTitle;
  const details = refDetails;
  // console.log(form)
  title.value = filename.name
  details.value = extractedText
  // form[0][0].value = filename.name
  // form[0][2].value = extractedText
}

// let pHeader = document.getElementsByClassName('displayHeader');

export default function Create({ handleCreateUsers }) {
  const [title, setTitle] = useState('')
  const [paragraphing, setParagraphing] = useState(false)
  const [paragraphPattern, setParagraphPattern] = useState('')///[p\d]/gm
  const [linesPerParagraph, setLinesPerParagraph] = useState(5)
  const [paragraphsPerPage, setParagraphsPerPage] = useState(4)
  const [details, setDetails] = useState('')
  const [titleError, setTitleError] = useState(false)
  const [detailsError, setDetailsError] = useState(false)
  const [date, setDate] = useState('')
  const [place, setPlace] = useState('')
  const [duration, setDuration] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setTitleError(false)
    setDetailsError(false)

    if (title === '') {
      setTitleError(true)
    }
    if (details === '') {
      setDetailsError(true)
    }
    if (title && details) {
      handleCreateUsers({ title:title, details:details, date:date, place:place, duration:duration });
      // history.push('/');
      
      // fetch(`${env.url_local_server}/api/workouts/notes/`, {
      //   method: 'POST',
      //   headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
      //   body: JSON.stringify({ title:title, details:details, category:category })
      // })
      // .then(res => res.json())
      // .then(data => {console.log(data); history.push('/'); window.location.reload(true);})
      // .catch(err => console.log(err))
      // // .then(() => history.push('/'))
    } 
  }
  
  const createSchema = yup.object({
    userId: yup.string()
      .required()
      .min(1),
    firstName: yup.string()
      .required()
      .min(4),
    lastName: yup.string()
      .required()
      .min(4),
    otherNames: yup.string()
      .required()
      .min(1),
    email: yup.string()
      .min(4),
    password: yup.string()
      .min(4),
    telephone: yup.string()
      .min(4),
    // date: yup.string()
    //   .required()
    //   .test('is-num-1-5', 'Rating must be a number 1 - 5', (val) => {
    //     return parseInt(val) < 6 && parseInt(val) > 0;
    //   }),
  });
  
  // useEffect(() => {
  //   // pHeader[0].textContent = "Add Book";
  // }, [])
  
  return (
    <ScrollView>
      <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>Users</Text>
      <View style={globalStyles.checkboxContainer}>
        {/* <CheckBox
          value={paragraphing}
          onValueChange={() => setParagraphing(!paragraphing)}
          // id="paragraphing"
          style={globalStyles.checkbox}
        /> */}
        {/* <BouncyCheckbox
          // value={paragraphing}
          onPress={() => setParagraphing(!paragraphing)}
          // id="paragraphing"
          style={globalStyles.checkbox}
        /> */}
        {/* <Pressable onPress={() => setParagraphing(!paragraphing)} style={globalStyles.checkbox}>
          <AnimatedCheckbox
            checked={paragraphing}
            // onValueChange={() => setParagraphing(!paragraphing)}
            // id="paragraphing"
          />
        </Pressable> */}
        {/* <Text style={globalStyles.label}>Paragraphing</Text> */}
      </View>
      <Formik
        initialValues={{ userId: '', firstName: '', lastName: '', otherNames: '', email: '', password: '', telephone: '' }}
        validationSchema={createSchema}
        onSubmit={(values, actions) => {
          handleCreateUsers(values);
          actions.resetForm();
          
        }}
      >
        {props => (
          <View ref={referenceView}>
            <TextInput
              style={{...globalStyles.input, marginHorizontal: 4}}
              placeholder='User Id'
              onChangeText={props.handleChange('userId')}
              onBlur={props.handleBlur('userId')} 
              value={props.values.userId}
              id="userId"
            />
            <Text style={globalStyles.errorText}>{props.touched.userId && props.errors.userId}</Text>

            <TextInput
              style={{...globalStyles.input, marginHorizontal: 4}}
              placeholder='firstName'
              onChangeText={props.handleChange('firstName')}
              onBlur={props.handleBlur('firstName')} 
              value={props.values.firstName}
              id="firstName"
            />
            <Text style={globalStyles.errorText}>{props.touched.firstName && props.errors.firstName}</Text>

            <TextInput
              style={{...globalStyles.input, marginHorizontal: 4}}
              placeholder='lastName'
              onChangeText={props.handleChange('lastName')}
              onBlur={props.handleBlur('lastName')} 
              value={props.values.lastName}
              id="tilastNametle"
            />
            {/* only if the left value is a valid string, will the right value be displayed */}
            <Text style={globalStyles.errorText}>{props.touched.lastName && props.errors.lastName}</Text>

            <TextInput
              style={{...globalStyles.input, minHeight: 120, marginHorizontal: 4}}
              placeholder='otherNames'
              onChangeText={props.handleChange('otherNames')}
              onBlur={props.handleBlur('otherNames')}
              value={props.values.otherNames}
              id="otherNames"
            />
            <Text style={globalStyles.errorText}>{props.touched.otherNames && props.errors.otherNames}</Text>

            <TextInput 
              style={{...globalStyles.input, marginHorizontal: 4}}
              placeholder='email'
              onChangeText={props.handleChange('email')}
              onBlur={props.handleBlur('email')} 
              value={props.values.email}
              id="email"
            />
            <Text style={globalStyles.errorText}>{props.touched.email && props.errors.email}</Text>

            <TextInput 
              style={{...globalStyles.input, marginHorizontal: 4}}
              placeholder='password'
              onChangeText={props.handleChange('password')}
              onBlur={props.handleBlur('password')} 
              value={props.values.password}
              id="password"
            />
            <Text style={globalStyles.errorText}>{props.touched.password && props.errors.password}</Text>
            
            <TextInput 
              style={{...globalStyles.input, marginHorizontal: 4}}
              placeholder='telephone'
              onChangeText={props.handleChange('telephone')}
              onBlur={props.handleBlur('telephone')} 
              value={props.values.telephone}
              id="telephone"
            />
            <Text style={globalStyles.errorText}>{props.touched.telephone && props.errors.telephone}</Text>

            <TouchableOpacity onPress={props.handleSubmit}>
            <View style={globalStyles.submitButton}>
                <Text style={{fontSize: 24}}>Submit</Text>
            </View>
            </TouchableOpacity>
            {/* <Button color='#9c5e5e' title="Submit" onPress={props.handleSubmit} />  */}
            {/* <TouchableOpacity
              style={{...globalStyles.button, backgroundColor: '#9c5e5e'}}
              activeOpacity={0.5}
              onPress={props.handleSubmit}
            >
              <Text>Submit</Text>
            </TouchableOpacity> */}
          </View>
        )}
      </Formik>
      
    </ScrollView>
  )

  

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    marginTop: 20,
    marginBottom: 20,
    display: 'flex',
    // fontSize: 24,
    // position: "static"
  },
  mainBody: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  buttonStyle: {
    backgroundColor: '#307ecc',
    borderWidth: 0,
    color: '#FFFFFF',
    borderColor: '#307ecc',
    height: 40,
    alignItems: 'center',
    borderRadius: 30,
    marginLeft: 35,
    marginRight: 35,
    marginTop: 15,
  },
  buttonTextStyle: {
    color: '#FFFFFF',
    paddingVertical: 10,
    fontSize: 16,
  },
  textStyle: {
    backgroundColor: '#fff',
    fontSize: 15,
    marginTop: 16,
    marginLeft: 35,
    marginRight: 35,
    textAlign: 'center',
  },
});