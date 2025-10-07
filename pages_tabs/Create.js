import React, { useEffect, useState } from 'react'
import UploadButton from '../components/UploadButton'
import CategoryCard from '../components/CategoryCard'

import { StyleSheet, View, Text, ScrollView, TextInput, Button, TouchableOpacity, Pressable, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
// import CheckBox from '@react-native-community/checkbox';
import BouncyCheckbox from "react-native-bouncy-checkbox";
import AnimatedCheckbox from 'react-native-checkbox-reanimated'
import { globalStyles } from '../styles/global';
import { colors } from '../styles/colors';
import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { Formik } from 'formik';
import * as yup from 'yup';

// const env = require('../env')
import env from '../env'

let refView;
let refName;
let refTitle;
let refDetails;
let refChapters;
let refParagraphs;
let refPages;
let refChaptersTagLengths;
let refParagraphsTagLengths;
let refPagesTagLengths;

let refChapterHeadingsMatchCum;
let refParagraphHeadingsMatchCum;

let refChapterHeadingsReplaceCum;
let refParagraphHeadingsReplaceCum;

let refChapterHeadingsDiffAdded;
let refParagraphHeadingsDiffAdded;

let refNonGaps;
let refNonGapsLengths;
let refGaps;
let refGapsLengths;
let refGapsBreakDown;
let refGapsLengthsBreakDown;
let refGapsBreakDownTypes;
let refOthers;

const referenceView = (element) => {
  // element.innerText="gogovie";
  // console.log(element);
  refView = element;
};
const referenceName = (element) => {
  refName = element;
};
const referenceTitle = (element) => {
  refTitle = element;
};
const referenceDetails = (element) => {
  refDetails = element;
};
// const referenceChapters = (element) => {
//   refChapters = element;
// };
// const referenceParagraphs = (element) => {
//   refParagraphs = element;
// };
// const referencePages = (element) => {
//   refPages = element;
// };

const getDetails = (extractedObj, filename) => {
  const form = refView;
  const name = refName;
  const title = refTitle;
  const details = refDetails;
  // const chapters = refChapters;
  // const paragraphs = refParagraphs;
  // const pages = refPages;
  // console.log(form)
  name.value = filename.name
  title.value = filename.name
  details.value = extractedObj[0]
  // chapters.value = extractedObj[1]
  // paragraphs.value = extractedObj[2]
  // pages.value = extractedObj[3]
  refChapters = extractedObj[1]
  refParagraphs = extractedObj[2]
  refPages = extractedObj[3]

  refChapterHeadingsMatchCum = extractedObj[4]
  refParagraphHeadingsMatchCum = extractedObj[5]

  refChapterHeadingsReplaceCum = extractedObj[6]
  refParagraphHeadingsReplaceCum = extractedObj[7]

  refChapterHeadingsDiffAdded = extractedObj[8]
  refParagraphHeadingsDiffAdded = extractedObj[9]

  refChaptersTagLengths = extractedObj[10]
  refParagraphsTagLengths = extractedObj[11]
  refPagesTagLengths = extractedObj[12]

  refNonGaps = extractedObj[13]
  refNonGapsLengths = extractedObj[14]
  refGaps = extractedObj[15]
  refGapsLengths = extractedObj[16]
  refGapsBreakDown = extractedObj[17]
  refGapsLengthsBreakDown = extractedObj[18]
  refGapsBreakDownTypes = extractedObj[19]
  refOthers = extractedObj[20]

  // form[0][0].value = filename.name
  // form[0][2].value = extractedText
}

// let pHeader = document.getElementsByClassName('displayHeader');

export default function Create({ handleCreateMain, handleCategory, handleDeleteCategory, exportDb, importDb, remote, global }) {
  const [categories, setCategories] = useState(global.categories)
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [paragraphing, setParagraphing] = useState(false)
  const [paragraphPattern, setParagraphPattern] = useState('^[A-Z\\d][A-Z \\d\\W]*$')///[p\d]/gm
  const [paragraphPattern2, setParagraphPattern2] = useState('')
  const [linesPerParagraph, setLinesPerParagraph] = useState(5)
  const [paragraphsPerPage, setParagraphsPerPage] = useState(4)
  const [chapterPattern, setChapterPattern] = useState('')
  const [pagePattern, setPagePattern] = useState('')
  const [details, setDetails] = useState('')
  const [nameError, setNameError] = useState(false)
  const [titleError, setTitleError] = useState(false)
  const [detailsError, setDetailsError] = useState(false)
  const [date, setDate] = useState('')
  const [place, setPlace] = useState('')
  const [duration, setDuration] = useState('')
  const [chapters, setChapters] = useState('')
  const [paragraphs, setParagraphs] = useState('')
  const [pages, setPages] = useState('')
  const [modalAction, setModalAction] = useState('add')

  const handleSubmit = (e) => {
    e.preventDefault()
    setTitleError(false)
    setDetailsError(false)

    if (name === '') {
      setNameError(true)
    }
    if (title === '') {
      setTitleError(true)
    }
    if (details === '') {
      setDetailsError(true)
    }
    if (title && details) {
      handleCreateMain({ name:name, title:title, details:details, date:date, place:place, duration:duration });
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
    // episode: yup.string()
    //   .required()
    //   .min(1),
    category: yup.string()
      .required()
      .min(3),
    name: yup.string()
      .required()
      .min(3),
    title: yup.string()
      .required()
      .min(3),
    details: yup.string()
      .required()
      .min(8),
    date: yup.string()
      .min(3),
    place: yup.string()
      .min(3),
    duration: yup.string()
      .min(1),
    // date: yup.string()
    //   .required()
    //   .test('is-num-1-5', 'Rating must be a number 1 - 5', (val) => {
    //     return parseInt(val) < 6 && parseInt(val) > 0;
    //   }),
  });

  const categorySchema = yup.object({
    name: yup.string()
      .required()
      .min(3),
    level: yup.string()
      .required()
      .min(1),
    // description: yup.string()
    //   .min(8),
  });
  
  // useEffect(() => {
    
  // }, [global.categories])
  
  let retVal = () => (
    modalAction==='add'?
    <ScrollView keyboardDismissMode='on-drag'>
      <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>Add Contents</Text>
      {remote?
      <View style={globalStyles.checkboxContainer}>
        {/* <CheckBox
          value={paragraphing}
          onValueChange={() => setParagraphing(!paragraphing)}
          // id="paragraphing"
          style={globalStyles.checkbox}
        /> */}
        <BouncyCheckbox
          // value={paragraphing}
          onPress={() => setParagraphing(!paragraphing)}
          // id="paragraphing"
          style={globalStyles.checkbox}
        />
        {/* <Pressable onPress={() => setParagraphing(!paragraphing)} style={globalStyles.checkbox}>
          <AnimatedCheckbox
            checked={paragraphing}
            // onValueChange={() => setParagraphing(!paragraphing)}
            // id="paragraphing"
          />
        </Pressable> */}
        <Text style={globalStyles.label}>Paragraphing</Text>
      </View>
      :null
      }
      <View style={paragraphing?{ display: 'flex', backgroundColor: '#e3e3e3', borderWidth: 2, borderStyle: 'dashed' }:{ display: 'none' }}>
        <TextInput
          // style={ {...styles.field, borderWidth: 1, borderStyle: 'dotted'} }          
          style={{...styles.label, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
          placeholder='Chapter Pattern (if any...)'
          onChangeText={(e) => setChapterPattern(e)}
          value={chapterPattern}
          id="chapterPattern"
          multiline
        />
        <TextInput
          // style={ {...styles.field, borderWidth: 1, borderStyle: 'dotted'} }          
          style={{...styles.label, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
          placeholder='Paragraph Pattern if any...'
          onChangeText={(e) => setParagraphPattern(e)}
          value={paragraphPattern}
          id="paragraphPattern"
          multiline
        />
        <TextInput
          // style={ {...styles.field, borderWidth: 1, borderStyle: 'dotted'} }          
          style={{...styles.label, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
          placeholder='Ending Paragraph Pattern (if any...)'
          onChangeText={(e) => setParagraphPattern2(e)}
          value={paragraphPattern2}
          id="paragraphPattern2"
          multiline
        />
        <TextInput
          // style={ {...styles.field, borderWidth: 1, borderStyle: 'dotted'} }          
          style={{...styles.label, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
          placeholder='Page Pattern (if any...)'
          onChangeText={(e) => setPagePattern(e)}
          value={pagePattern}
          id="pagePattern"
          multiline
        />
        {/* <TextInput
          style={styles.field}          
          placeholder='Lines Per Paragraph'
          onChangeText={(e) => setLinesPerParagraph(e.target.value)}
          value={linesPerParagraph}
          id="linesPerParagraph"
        /> */}
        <View style={paragraphPattern?{ display: 'none'}:{ display: 'flex' }}>
        {/* <View style={ {flexDirection: 'row', width: '100%'}}> */}
          <View><Text style={styles.label}>Lines Per Paragraph</Text></View>
          <Picker
            // style={ {...styles.field, borderWidth: 1, borderStyle: 'dotted'} }
            style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
            //placeholder='Lines Per Paragraph'
            selectedValue={linesPerParagraph}
            onValueChange={(e) => setLinesPerParagraph(e)}
            id="linesPerParagraph"
          >
            <Picker.Item label="5" value="5" />
            <Picker.Item label="10" value="10" />
            <Picker.Item label="15" value="15" />
          </Picker>
        {/* </View> */}
        {/* <TextInput
          style={styles.field}          
          placeholder='Paragraphs Per Page'
          onChangeText={(e) => setParagraphsPerPage(e.target.value)}
          value={paragraphsPerPage}
          id="paragraphsPerPage"
        /> */}
        {/* <View style={ {flexDirection: 'row', width: '100%'}}> */}
          <View><Text style={styles.label}>Paragraphs Per Page</Text></View>
          <Picker
            // style={ {...styles.field, borderWidth: 1, borderStyle: 'dotted'} }
            style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
            //placeholder='Paragraphs Per Page'
            selectedValue={paragraphsPerPage}
            onValueChange={(e) => setParagraphsPerPage(e)}
            id="paragraphsPerPage"
          >
            <Picker.Item label="5" value="5" />
            <Picker.Item label="10" value="10" />
            <Picker.Item label="15" value="15" />
          </Picker>
        {/* </View> */}
        </View>
      </View>
      {remote?
      <UploadButton position="static" paragraphing={paragraphing} chapterPattern={chapterPattern} paragraphPattern={paragraphPattern} paragraphPattern2={paragraphPattern2} linesPerParagraph={linesPerParagraph} paragraphsPerPage={paragraphsPerPage} pagePattern={pagePattern} getDetails={getDetails} exportDb={exportDb} importDb={importDb} />
      :null
      }
      {/* <form noValidate autoComplete="off" className="create" onSubmit={handleSubmit}>
        <TextField className={classes.field}
          onChange={(e) => setTitle(e.target.value)}
          label="Title" 
          variant="outlined" 
          color="secondary"
          multiline
          rows={1}
          required
          error={titleError}
          id="title"
        />
        <TextField className={classes.field}
          onChange={(e) => setDetails(e.target.value)}
          label="Details"
          variant="outlined"
          color="secondary"
          multiline
          rows={14}
          fullWidth
          required
          error={detailsError}
          id="details"
        />
        <TextField className={classes.field}
          onChange={(e) => setDate(e.target.value)}
          label="Date" 
          variant="outlined" 
          color="secondary"
          multiline
          rows={1}
          error={titleError}
          id="date"
        />
        <TextField className={classes.field}
          onChange={(e) => setPlace(e.target.value)}
          label="Place" 
          variant="outlined" 
          color="secondary"
          multiline
          rows={1}
          error={titleError}
          id="place"
        />
        <TextField className={classes.field}
          onChange={(e) => setDuration(e.target.value)}
          label="Duration" 
          variant="outlined" 
          color="secondary"
          multiline
          rows={1}
          error={titleError}
          id="duration"
        />

        <Button
          type="submit" 
          color="secondary" 
          variant="contained"
          endIcon={<KeyboardArrowRightIcon />}>
          Submit
        </Button>
      </form> */}
      <Formik
        initialValues={{ episode: '1', category: categories&&categories.length>0?`${categories[0].name}`:null, name: '', title: '', details: '', date: '', place: '', duration: '', chapters: refChapters, paragraphs: refParagraphs, pages: refPages, chapterheadingsmatchcum: refChapterHeadingsMatchCum, paragraphheadingsmatchcum: refParagraphHeadingsMatchCum, chapterheadingsreplacecum: refChapterHeadingsReplaceCum, paragraphheadingsreplacecum: refParagraphHeadingsReplaceCum, chapterheadingsdiffadded: refChapterHeadingsDiffAdded, paragraphheadingsdiffadded: refParagraphHeadingsDiffAdded, chapterstaglengths: refChaptersTagLengths, paragraphstaglengths: refParagraphsTagLengths, pagestaglengths: refPagesTagLengths, nongaps: refNonGaps, nongapslengths: refNonGapsLengths, gaps: refGaps, gapslengths: refGapsLengths, gapsbreakdown: refGapsBreakDown, gapslengthsbreakdown: refGapsLengthsBreakDown, gapsbreakdowntypes: refGapsBreakDownTypes, others: refOthers }}
        validationSchema={createSchema}
        onSubmit={(values, actions) => {
          values.chapters = refChapters;
          values.paragraphs = refParagraphs;
          values.pages = refPages;

          values.chapterheadingsmatchcum = refChapterHeadingsMatchCum;
          values.paragraphheadingsmatchcum = refParagraphHeadingsMatchCum;

          values.chapterheadingsreplacecum = refChapterHeadingsReplaceCum;
          values.paragraphheadingsreplacecum = refParagraphHeadingsReplaceCum;

          values.chapterheadingsdiffadded = refChapterHeadingsDiffAdded;
          values.paragraphheadingsdiffadded = refParagraphHeadingsDiffAdded;

          values.chapterstaglengths = refChaptersTagLengths;
          values.paragraphstaglengths = refParagraphsTagLengths;
          values.pagestaglengths = refPagesTagLengths;

          values.nongaps = refNonGaps;
          values.nongapslengths = refNonGapsLengths;
          values.gaps = refGaps;
          values.gapslengths = refGapsLengths;
          values.gapsbreakdown = refGapsBreakDown;
          values.gapslengthsbreakdown = refGapsLengthsBreakDown;
          values.gapsbreakdowntypes = refGapsBreakDownTypes;
          values.others = refOthers;
          console.log(values);
          
          handleCreateMain(values);
          actions.resetForm();
        }}
      >
        {props => (
          <View ref={referenceView}>
            {/* <TextInput
              style={{...globalStyles.input, marginHorizontal: 4}}
              placeholder='Episode'
              onChangeText={props.handleChange('episode')}
              onBlur={props.handleBlur('episode')} 
              value={props.values.episode}
              id="episode"
            />
            <Text style={globalStyles.errorText}>{props.touched.episode && props.errors.episode}</Text> */}
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity style={ {backgroundColor: '#e3e3e3'} } onPress={() => setModalAction('category')}><MaterialIcons size={30} color='#999999' name = 'add' /></TouchableOpacity>
              <Text style={styles.label}>Category</Text>
            </View>
            <Picker
              // style={ {...styles.field, borderWidth: 1, borderStyle: 'dotted'} }
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              //placeholder='Category'
              selectedValue={props.values.category}
              onValueChange={props.handleChange('category')}
              // onValueChange={(e) => {setCategory(e); props.handleChange('category');}}
              // onValueChange={(e) => {props.handleChange('category');}}
              id="category"
            >
              {categories&&categories.length>0?categories.map(category=><Picker.Item key={category.id} label={category.description} value={category.name} />):null}
              {/* <Picker.Item label="Booklets" value="booklets" />
              <Picker.Item label="Tracts" value="tracts" /> */}
            </Picker>
            <Text style={globalStyles.errorText}>{props.touched.category && props.errors.category}</Text>

            <TextInput
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              placeholder='Name'
              onChangeText={props.handleChange('name')}
              // onBlur={props.handleBlur('name')} 
              value={props.values.name}
              id="name"
              ref={referenceName}
            />
            <Text style={globalStyles.errorText}>{props.touched.name && props.errors.name}</Text>

            <TextInput
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              placeholder='Title'
              onChangeText={props.handleChange('title')}
              // onBlur={props.handleBlur('title')} 
              value={props.values.title}
              id="title"
              ref={referenceTitle}
            />
            {/* only if the left value is a valid string, will the right value be displayed */}
            <Text style={globalStyles.errorText}>{props.touched.title && props.errors.title}</Text>

            <TextInput
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, minHeight: 120, marginHorizontal: 4}}
              multiline
              placeholder='Details'
              onChangeText={props.handleChange('details')}
              // onBlur={props.handleBlur('details')}
              value={props.values.details}
              id="details"
              ref={referenceDetails}
            />
            <Text style={globalStyles.errorText}>{props.touched.details && props.errors.details}</Text>

            <TextInput 
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              placeholder='Date'
              onChangeText={props.handleChange('date')}
              // onBlur={props.handleBlur('date')} 
              value={props.values.date}
              id="date"
            />
            <Text style={globalStyles.errorText}>{props.touched.date && props.errors.date}</Text>

            <TextInput 
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              placeholder='Place'
              onChangeText={props.handleChange('place')}
              // onBlur={props.handleBlur('place')} 
              value={props.values.place}
              id="place"
            />
            <Text style={globalStyles.errorText}>{props.touched.place && props.errors.place}</Text>
            
            <TextInput 
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              placeholder='Duration'
              onChangeText={props.handleChange('duration')}
              // onBlur={props.handleBlur('duration')} 
              value={props.values.duration}
              id="duration"
            />
            <Text style={globalStyles.errorText}>{props.touched.duration && props.errors.duration}</Text>

            <TouchableOpacity onPress={props.handleSubmit}>
              <View style={{...globalStyles.submitButton, width: '25%', backgroundColor: colors.decor[4], zIndex: -1}}>
                <Text style={{fontSize: 24, color: colors.primary[0]}}>Ok</Text>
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
    :
    (modalAction==='category'?
    <ScrollView keyboardDismissMode='on-drag'>
      <View>
        <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>Add Category</Text>
        <TouchableOpacity style={ {position: 'absolute', left: 10, backgroundColor: '#e3e3e3'} } onPress={() => setModalAction('add')}><MaterialIcons size={30} color='#999999' name = 'arrow-back' /></TouchableOpacity>
      </View>
      <Formik
        initialValues={{ name: '', level: '', description: '' }}
        validationSchema={categorySchema}
        onSubmit={(values, actions) => {
          handleCategory(values);
          actions.resetForm();
          
        }}
      >
        {props => (
          <View>
            {/* <TextInput
              style={{...globalStyles.input, marginHorizontal: 4}}
              placeholder='Id'
              onChangeText={props.handleChange('id')}
              onBlur={props.handleBlur('id')} 
              value={props.values.id}
              id="id"
            />
            <Text style={globalStyles.errorText}>{props.touched.id && props.errors.id}</Text> */}

            <TextInput
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              placeholder='Name'
              onChangeText={props.handleChange('name')}
              // onBlur={props.handleBlur('name')} 
              value={props.values.name}
              id="name"
            />
            <Text style={globalStyles.errorText}>{props.touched.name && props.errors.name}</Text>

            <TextInput
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              placeholder='Level'
              onChangeText={props.handleChange('level')}
              // onBlur={props.handleBlur('level')} 
              value={props.values.level}
              id="level"
            />
            
            <Text style={globalStyles.errorText}>{props.touched.level && props.errors.level}</Text>
            <TextInput
              style={{...globalStyles.input, borderStyle:'dotted', borderWidth: 3, marginHorizontal: 4}}
              placeholder='Description'
              onChangeText={props.handleChange('description')}
              // onBlur={props.handleBlur('description')} 
              value={props.values.description}
              id="description"
            />
            {/* only if the left value is a valid string, will the right value be displayed */}
            <Text style={globalStyles.errorText}>{props.touched.description && props.errors.description}</Text>

            <TouchableOpacity onPress={props.handleSubmit}>
              <View style={{...globalStyles.submitButton, width: '25%', backgroundColor: colors.decor[4], zIndex: -1}}>
                <Text style={{fontSize: 24, color: colors.primary[0]}}>Ok</Text>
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
      
      <View style={globalStyles.container}>
        <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>Delete Category</Text>
        {categories.map(category => (
          <CategoryCard key={category.id} category={category} handleDeleteCategory={handleDeleteCategory} />
        ))}
      </View>
    </ScrollView>
    :
    null
    )
  )

  return (
    retVal()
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
  label: {
    paddingVertical: 8,
    // fontSize: 24,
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