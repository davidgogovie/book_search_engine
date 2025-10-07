import React, { useEffect, useState } from 'react'
import { StyleSheet, View, ScrollView, SafeAreaView, Text, TextInput, Button, CheckBox, TouchableOpacity, TouchableHighlight, FlatList, Modal,
    TouchableWithoutFeedback, Keyboard } from 'react-native';
// import RadioGroup,{Radio} from "react-native-radio-input";
import { globalStyles } from '../styles/global';
import { MaterialIcons } from '@expo/vector-icons';
// import InputColor from 'react-input-color';
import ColorPicker from 'react-native-wheel-color-picker';
// import { ColorPicker } from 'react-native-color-picker';
import { colors } from '../styles/colors';
import { Formik } from 'formik';
import * as yup from 'yup';

import HighlighterCard from '../components/HighlighterCard';
import StyledSelectionCard from '../components/StyledSelectionCard';
import CommentedSelectionCard from '../components/CommentedSelectionCard';
import MatchCard from '../components/MatchCard';
import BouncyCheckbox from "react-native-bouncy-checkbox";

import Slider from '@react-native-community/slider';
import { SelectList } from 'react-native-dropdown-select-list'
import SelectDropdown from 'react-native-select-dropdown'

// const env = require('../env')
import env from '../env'

let HighlightersComponents;

export default function Highlighters({ handleStop, handleDataCounter, handleSetCurrentPosition, handleSettings, handleCustomFontFamily, handleCustomFontSize, handleSelection, handleSetModalOpen, modalMode, modalOpen, setModalOpen, highlighters, handleSetHighlighters, matches, handleMatches, styledSelections, handleSetStyledSelections, commentedSelections, handleSetCommentedSelections, rangesMatched, rangesStyled, rangesCommented, rangesMatched2, rangesStyled2, rangesCommented2, rangesDataPartial, sObj, selectText, remote, content, displayUri, item, items, options, initials, handleSetGlobal, appData, appDataAsync, fetchStyledSelectionsAsync, fetchCommentedSelectionsAsync }) {
  const [show, setShow] = useState(true)
  const [mode, setMode] = useState(modalMode)//view, edit(update/delete), insert, matches
  const [name, setName] = useState()
  const [format, setFormat] = useState()
  const [comment, setComment] = useState()
  const [nameError, setNameError] = useState(false)
  const [formatError, setFormatError] = useState(false)
  const [backgroundColor, setBackgroundColor] = useState('#2196f3')
  const [color, setColor] = useState('#000000')
  const [fontSize, setFontSize] = useState()
  const [fontStyle, setFontStyle] = useState()
  const [fontFamily, setFontFamily] = useState()
  const [textDecoration, setTextDecoration] = useState()
  const [textTransform, setTextTransform] = useState()
  // const [highlighters2, setHighlighters2] = useState(highlighters)

  const [selectedFontFamily, setSelectedFontFamily] = React.useState(initials.customFontFamily);
  const [selectedFontSize, setSelectedFontSize] = React.useState(initials.customFontSize);
  let [isContentFlow, setIsContentFlow] = useState(initials.isContentFlow);

  const handleClick = (checked, option) => {
    // handleSetRemote(checked);

    handleSettings(checked, option);
    // setModalOpen(false);

    // if(checked){
    //   arr = [obj];
    //   setPattern([...pattern, obj]);
    // }else{
    //   arr = pattern.filter(item => item.id !== obj.id);
    //   setPattern(arr);
    // }
    // increment = increment + 1;
  }
  
  // const handleClick = (value) => {
  //   // initials.isContentFlow = value===1?true:false;
  //   // setIsContentFlow(initials.isContentFlow);
    
  //   handleIsContentFlow(value===1?true:false);
  //   setSliderValueIsContentFlow(value);
  // }

  const dataFontFamily = [
      // {key:'1', value:'Mobiles', disabled:true},
      // {key:'2', value:'Appliances'},
      // {key:'3', value:'Cameras'},
      // {key:'4', value:'Computers', disabled:true},
      // {key:'5', value:'Vegetables'},
      // {key:'6', value:'Diary Products'},
      // {key:'7', value:'Drinks'},

      {key:'1', value:'Quicksand_300Light'},
      {key:'2', value:'Cambria'},
      {key:'3', value:'Raleway_200ExtraLight'},
      {key:'4', value:'BubblerOne_400Regular'},
      {key:'5', value:'Caladea_400Regular'},
      {key:'6', value:'FiraSans_400Regular'},
      {key:'7', value:'Sniglet'},
      {key:'8', value:'PlaypenSans'},
  ]

  const dataFontSize = [
    {key:'1', value:'20'},
    {key:'2', value:'22'},
    {key:'3', value:'24'},
    {key:'4', value:'30'},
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
  ]
//   const [highlighters, setHighlighters] = useState(highlighters)

//   const handleSetHighlighters = (data) => {
//     setHighlighters(data);
//     handleSetGlobal({highlighters: data});
//   }

  let backgroundColorPicker;

  const handleSetName = (value) => {
    setName(value);
  };
  const handleBackgroundColorChange = (event) => {
    setBackgroundColor(event.target.value);
  };
  const handleColorChange = (event) => {
    setColor(event.target.value);
  };
  const handleFontSizeChange = (event) => {
    setFontSize(event.target.value);
  };
  const handleFontStyleChange = (event) => {
    setFontStyle(event.target.value);
  };
  const handleFontFamilyChange = (event) => {
    setFontFamily(event.target.value);
  };
  const handleTextDecorationChange = (event) => {
    setTextDecoration(event.target.value);
  };
  const handleTextTransformChange = (event) => {
    setTextTransform(event.target.value);
  };
  const handleSetComment = (value) => {
    setComment(value);
  };

  //CRUD operations
  const handleDeleteStyledSelection = (id, index) => {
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
      const newStyledSelections = styledSelections.filter(styledSelection => styledSelection.id.toString() != id.toString())
      handleSetGlobal({ styledSelections: newStyledSelections });
      selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'remove', what: 'styledselections'});
      // initials.styledSelectionsGlobal = initials.styledSelectionsGlobal.filter(styledSelection => styledSelection.id.toString() != id.toString());//requires to re-render
      fetchStyledSelectionsAsync({reason: 'remove', what: 'styledselections'})
      .then(d=>{
        // handleSelection({}, [], 'remove');
        // selection = {};
        // selected = [];
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'remove', what: 'styledselections'});
        //persist on the screen
        // sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
        // setFormatting(false);
      })
      .catch(err => {
        alert('err:'+err+' dav2 resource: styledselections remove inner');
      })
      // setValues({content: values.content, styledSelections: newStyledSelections, commentedSelections: values.commentedSelections, textToSpeech: values.textToSpeech, highlighters: values.highlighters});
      // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections);
      //persist on the screen
      // sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
      // setFormatting(false);

      // handleSetModalOpen(false, '');
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: styledselections remove outer');
    })
  }
  const handleDeleteCommentedSelection = (id, index) => {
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
      const newCommentedSelections = commentedSelections.filter(commentedSelection => commentedSelection.id.toString() != id.toString())
      handleSetGlobal({ commentedSelections: newCommentedSelections });
      selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'remove', what: 'commentedselections'});
      // initials.commentedSelectionsGlobal = initials.commentedSelectionsGlobal.filter(commentedSelection => commentedSelection.id.toString() != id.toString());//requires to re-render
      fetchCommentedSelectionsAsync({reason: 'remove', what: 'commentedselections'})
      .then(d=>{
        // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections, {reason: 'remove', what: 'commentedselections'});
        // handleSelection({}, [], 'remove');
        // selection = {};
        // selected = [];
        //persist on the screen
        // sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
        // setFormatting(false);
      })
      .catch(err => {
        alert('err:'+err+' dav2 resource: commentedselections remove inner');
      })
      // setValues({content: values.content, styledSelections: values.styledSelections, commentedSelections: newCommentedSelections, textToSpeech: values.textToSpeech, highlighters: values.highlighters});
      // selectText(item, sObj, sObj.styledSelections, sObj.commentedSelections);
      //persist on the screen
      // sObj.displayContentChange = sObj.displayContentChange + 1;//is not running useEffect
      // setFormatting(false);

      // handleSetModalOpen(false, '');
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: commentedselections remove outer');
    })
  }

  const handleInsert = (obj) => {
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/highlighters/`,'POST',obj,remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      // alert('before parse:'+data);
      data = JSON.parse(data);
      // alert('after parse:'+data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
        // alert('in array:'+data);
      }
      // alert('after array:'+data);

      if(Array.isArray(data) || typeof data === 'object'){
        handleSetHighlighters([...highlighters, data]);
      }else{
        obj.id = data;
        handleSetHighlighters([...highlighters, obj]);
      }
      // highlighters = [...highlighters, data];
      // setModalOpen(false);
      // setMode('view');
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: highlighters');
    })

    // fetch(`${env.url_local_server}/api/workouts/highlighters/`, {
    //     method: 'POST',
    //     headers: {'Content-Type': 'application/json;charset=UTF-8', 'Accept': 'application/json'},
    //     body: JSON.stringify(obj)
    //   })
    //   .then(res => res.json())
    //   .then(data => {
    //     // console.log(data);
    //     handleSetHighlighters([...highlighters, data]);
    //     // highlighters = [...highlighters, data];
    //   })
    //   .catch(err => console.log(err))
  }
  const handleDelete = async (id) => {
    let data;
    appDataAsync(`${env.url_local_server}/api/workouts/highlighters/` + id,'DELETE','',remote,0)
    // .then(res => res.json())
    .then(d => {data = d;
      data = JSON.parse(data);
      if(Array.isArray(data)){
        // data = [data];
        let v = [];
        data = data.map((value) => {v.push(value); return value;}).join(', ');
        data = v;
      }
      const newHighlighters = highlighters.filter(highlighter => highlighter.id != id)
      handleSetHighlighters(newHighlighters)
      // highlighters = newHighlighters

      // setModalOpen(false);
    })
    .catch(err => {
      alert('err:'+err+' dav2 resource: highlighters');
    })

    // await fetch(`${env.url_local_server}/api/workouts/highlighters/` + id, {
    //   method: 'DELETE'
    // })
    // const newHighlighters = highlighters.filter(highlighter => highlighter.id != id)
    // handleSetHighlighters(newHighlighters)
    // // highlighters = newHighlighters
  }

  const handleSubmit = (values) => {
    // setMode('view');
    setModalOpen(false);
    handleInsert(values);

  }
  const createSchema = yup.object({
    name: yup.string()
      .required()
      .min(4),
    backgroundColor: yup.string()
      .required()
      .min(4),
    color: yup.string()
      .min(4),
    fontSize: yup.string()
      .min(1),
    fontStyle: yup.string()
      .min(4),
    fontFamily: yup.string()
      .min(4),
    textDecoration: yup.string()
      .min(4),
    textTransform: yup.string()
      .min(4),
    comment: yup.string()
      .min(4),
    show: yup.string()
      .min(1),
  });

  HighlightersComponents = highlighters.length>0?highlighters.map((highlighter, index) => (
    <HighlighterCard key={'highlighter'+highlighter.id} index={index} highlighter={highlighter} handleDelete={handleDelete} handleSetModalOpen={handleSetModalOpen} displayUri={displayUri} item={item} items={items} options={options} remote={remote} />
  )):null

  // useEffect(() => {
  //   // fetch(`${env.url_local_server}/api/workouts/highlighters`)
  //   //   .then(res => res.json())
  //   //   .then(data => {
  //   //     setHighlighters(data);
  //   //     // handleSetGlobal({highlighters: highlighters});
  //   //   })
  // }, [highlighters])

  // useEffect(() => {
  //   HighlightersComponents = highlighters.length>0?highlighters.map((highlighter, index) => (
  //     <HighlighterCard key={'highlighter'+highlighter.id} index={index} highlighter={highlighter} handleDelete={handleDelete} handleSetModalOpen={handleSetModalOpen} displayUri={displayUri} item={item} items={items} options={options} remote={remote} />
  //   )):null;
  //   setHighlighters2(highlighters);
  // }, [highlighters.length])

  const returnVal = () => {
    if(mode == 'view'){
      return(
      <ScrollView style={globalStyles.container}>
        <View style={{ marginBottom: 30 }}>
          <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>FONTS / SETTINGS</Text>
          <TouchableOpacity style={{ position: 'absolute', top: 4 }} onPress={() => setMode('settings')}>
            <MaterialIcons
              name = 'more-vert'
              size={24}
              // style={{...globalStyles.button, borderWidth: 2}}
            />
          </TouchableOpacity>
        </View>
        <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>HIGHLIGHTERS</Text>
        <MaterialIcons 
            name='add' 
            size={24} 
            style={{...globalStyles.button, borderWidth: 2}}
            onPress={()=>setMode('insert')} 
        />

        {HighlightersComponents}

        <View>
          <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>STYLED SELECTIONS</Text>
          {styledSelections.length>0?styledSelections.map((styledSelection, index) => (
            <StyledSelectionCard key={'styledSelection'+styledSelection.id} index={index} styledSelection={styledSelection} handleDeleteStyledSelection={handleDeleteStyledSelection} handleStop={handleStop} rangesStyled={rangesStyled} rangesStyled2={rangesStyled2} rangesDataPartial={rangesDataPartial} handleDataCounter={handleDataCounter} handleSetCurrentPosition={handleSetCurrentPosition} handleSetModalOpen={handleSetModalOpen} displayUri={displayUri} item={item} items={items} options={options} remote={remote} content={content} initials={initials} highlighters={highlighters} />
          )):null}
        </View>

        <View>
          <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>COMMENTED SELECTIONS</Text>
          {commentedSelections.length>0?commentedSelections.map((commentedSelection, index) => (
            <CommentedSelectionCard key={'commentedSelection'+commentedSelection.id} index={index} commentedSelection={commentedSelection} handleDeleteCommentedSelection={handleDeleteCommentedSelection} handleStop={handleStop} rangesCommented={rangesCommented} rangesCommented2={rangesCommented2} rangesDataPartial={rangesDataPartial} handleDataCounter={handleDataCounter} handleSetCurrentPosition={handleSetCurrentPosition} handleSetModalOpen={handleSetModalOpen} displayUri={displayUri} item={item} items={items} options={options} remote={remote} content={content} initials={initials} />
          )):null}
        </View>
      </ScrollView>
      )
    }else{
      if(mode == 'insert'){
        return(
        <ScrollView style={globalStyles.container} keyboardDismissMode='on-drag'>
          <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>HIGHLIGHTERS</Text>
          <MaterialIcons 
              name='edit' 
              size={24} 
              style={{...globalStyles.button, borderWidth: 2}}
              onPress={()=>setMode('view')} 
          />
          <Formik
            initialValues={{ name: '', backgroundColor: '#2196f3', color: '#000000', fontSize: '', fontStyle: '', fontFamily: '', textDecoration: '', textTransform: '', comment: '', show: 'true' }}
            validationSchema={createSchema}
            onSubmit={(values, actions) => {
              values.show = values.show === "true";
              // console.log(values)
              handleSubmit(values);
              actions.resetForm();
            }}
          >
          {props => (
              <View>
                {/* <Text>Name</Text> */}
                <TextInput
                    style={{...globalStyles.input, marginHorizontal: 4}}
                    placeholder='Name here'
                    onChangeText={props.handleChange('name')}
                    onBlur={props.handleBlur('name')} 
                    value={props.values.name}
                    id="name"
                />
                <Text style={globalStyles.errorText}>{props.touched.name && props.errors.name}</Text>

                {/* <Text>BackgroundColor</Text> */}
                <View style={{flexDirection: 'row'}}>
                    {/* <TextInput
                        style={{...globalStyles.input, fontSize: 12, marginHorizontal: 4}}
                        placeholder='backgroundColor'
                        onChangeText={props.handleChange('backgroundColor')}
                        onBlur={props.handleBlur('backgroundColor')} 
                        value={backgroundColor}
                        // value={props.values.backgroundColor}
                        id="backgroundColor"
                    /> */}
                    {/* <InputColor
                        style={{zIndex: 1000, width: '100%'}}
                        onChange={({hex}) => { props.values.backgroundColor=hex; }}
                        // onChange={({hex}) => props.handleChange('backgroundColor')}
                        initialValue={props.values.backgroundColor}
                        placement="right"
                    /> */}
                </View>
                <Text style={globalStyles.errorText}>{props.touched.backgroundColor && props.errors.backgroundColor}</Text>

                {/* <Text>Color</Text>
                <View style={{flexDirection: 'row'}}>
                    <TextInput
                        style={{...globalStyles.input, fontSize: 12, marginHorizontal: 4}}
                        placeholder='color'
                        onChangeText={props.handleChange('color')}
                        onBlur={props.handleBlur('color')} 
                        value={color}
                        // value={props.values.color}
                        id="color"
                    />
                    <InputColor
                        onChange={({hex}) => setColor(hex)}
                        initialValue={props.values.color}
                        placement="right"
                    />
                </View>
                <Text style={globalStyles.errorText}>{props.touched.color && props.errors.color}</Text> */}

                <ColorPicker
                    ref={r => { backgroundColorPicker = r }}
                    color={props.values.backgroundColor}
                    // swatchesOnly={this.state.swatchesOnly}
                    onColorChange={props.handleChange('backgroundColor')}
                    onColorChangeComplete={props.handleChange('backgroundColor')}
                    thumbSize={20}
                    sliderSize={20}
                    noSnap={true}
                    row={false}
                    // swatchesLast={this.state.swatchesLast}
                    // swatches={this.state.swatchesEnabled}
                    // discrete={this.state.disc}
                />
                {/* <Button onPress={() => backgroundColorPicker.revert()} /> */}
                {/* <Text>FontSize</Text>
                <Picker
                    //placeholder='fontSize'
                    selectedValue={props.values.fontSize}
                    onValueChange={props.handleChange('fontSize')}
                    id="fontSize"
                >
                    <Picker.Item label="10" value="10" />
                    <Picker.Item label="20" value="20" />
                    <Picker.Item label="30" value="30" />
                </Picker>
                <Text style={globalStyles.errorText}>{props.touched.fontSize && props.errors.fontSize}</Text>

                <Text>FontStyle</Text>
                <Picker
                    //placeholder='fontStyle'
                    selectedValue={props.values.fontStyle}
                    onValueChange={props.handleChange('fontStyle')}
                    id="fontStyle"
                >
                    <Picker.Item label="normal" value="normal" />
                    <Picker.Item label="italic" value="italic" />
                    <Picker.Item label="oblique" value="oblique" />
                    <Picker.Item label="initial" value="initial" />
                    <Picker.Item label="inherit" value="inherit" />
                </Picker>
                <Text style={globalStyles.errorText}>{props.touched.fontStyle && props.errors.fontStyle}</Text>

                <Text>FontFamily</Text>
                <Picker
                    //placeholder='fontFamily'
                    selectedValue={props.values.fontFamily}
                    onValueChange={props.handleChange('fontFamily')}
                    id="fontFamily"
                >
                    <Picker.Item label="arial" value="arial" />
                    <Picker.Item label="roboto" value="roboto" />
                    <Picker.Item label="poppins" value="poppins" />
                </Picker>
                <Text style={globalStyles.errorText}>{props.touched.fontFamily && props.errors.fontFamily}</Text>

                <Text>TextDecoration</Text>
                <Picker
                    //placeholder='textDecoration'
                    selectedValue={props.values.textDecoration}
                    onValueChange={props.handleChange('textDecoration')}
                    id="textDecoration"
                >
                    <Picker.Item label="overline" value="overline" />
                    <Picker.Item label="line-through" value="line-through" />
                    <Picker.Item label="underline" value="underline" />
                </Picker>
                <Text style={globalStyles.errorText}>{props.touched.textDecoration && props.errors.textDecoration}</Text>

                <Text>TextTransform</Text>
                <Picker
                    //placeholder='textTransform'
                    selectedValue={props.values.textTransform}
                    onValueChange={props.handleChange('textTransform')}
                    id="textTransform"
                >
                    <Picker.Item label="Lowercase" value="Lowercase" />
                    <Picker.Item label="Uppercase" value="Uppercase" />
                    <Picker.Item label="Capitalize" value="Capitalize" />
                </Picker>
                <Text style={globalStyles.errorText}>{props.touched.textTransform && props.errors.textTransform}</Text> */}

                {/* <Text>Comment</Text>
                <TextInput
                    style={{...globalStyles.input, fontSize: 12, marginHorizontal: 4}}
                    placeholder='comment'
                    onChangeText={props.handleChange('comment')}
                    onBlur={props.handleBlur('comment')} 
                    value={props.values.comment}
                    id="comment"
                    multiline
                />
                <Text style={globalStyles.errorText}>{props.touched.comment && props.errors.comment}</Text> */}

                {/* <Text>Show</Text>
                <RadioGroup getChecked={props.handleChange('show')}>
                  <Radio iconName={"lens"} label={"True"} value={"true"} />
                  <Radio iconName={"lens"} label={"False"} value={"false"} />
                </RadioGroup>
                <Text style={globalStyles.errorText}>{props.touched.show && props.errors.show}</Text> */}
                <TouchableOpacity onPress={props.handleSubmit}>
                  <View style={{...globalStyles.submitButton, width: '25%', backgroundColor: colors.decor[4], zIndex: -1}}>
                      <Text style={{fontSize: 24, color: colors.primary[0]}}>Ok</Text>
                  </View>
                </TouchableOpacity>
                {/* <Button color='#9c5e5e' title="Submit" onPress={props.handleSubmit} />  */}
              </View>
          )}
          </Formik>

          {/* <form noValidate autoComplete="off" className="create" onSubmit={(e)=>handleSubmit(e)}>
            <TextField className={classes.field}
              onChange={(e) => handleSetName(e.target.value)}
              label="Name" 
              variant="outlined" 
              color="secondary"
              multiline
              rows={1}
              fullWidth
              required
              error={nameError}
              id="name"
            />
            <TextField className={classes.field}
              onChange={(e) => handleBackgroundColorChange(e)}
              label="Background Color" 
              variant="outlined" 
              color="secondary"
              fullWidth
              required
              // error={nameError}
              id="backgroundColor"
              type="color"
              value={backgroundColor}
            />
            <TextField className={classes.field}
              onChange={(e) => handleColorChange(e)}
              label="Text Color" 
              variant="outlined" 
              color="secondary"
              fullWidth
              // error={nameError}
              id="color"
              type="color"
              value={color}
            />
            <FormControl className={classes.formControl} fullWidth>
                <InputLabel id="fontSizeLabel">Font Size</InputLabel>
                <Select
                  onChange={(e) => handleFontSizeChange(e)}
                  labelId="fontSizeLabel"
                  id="fontSize"
                  value={fontSize}
                  // onChange={handleChange}
                >
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
                
              </FormControl>
              <FormControl className={classes.formControl} fullWidth>
                <InputLabel id="fontStyleLabel">Font Style</InputLabel>
                <Select
                  onChange={(e) => handleFontStyleChange(e)}
                  labelId="fontStyleLabel"
                  id="fontStyle"
                  value={fontStyle}
                >
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={'normal'}>Normal</MenuItem>
                  <MenuItem value={'italic'}>Italic</MenuItem>
                  <MenuItem value={'oblique'}>Oblique</MenuItem>
                  <MenuItem value={'initial'}>Initial</MenuItem>
                  <MenuItem value={'inherit'}>Inherit</MenuItem>
                </Select>
              </FormControl>
              <FormControl className={classes.formControl} fullWidth>
                <InputLabel id="fontFamilyLabel">Font Family</InputLabel>
                <Select
                  onChange={(e) => handleFontFamilyChange(e)}
                  labelId="fontFamilyLabel"
                  id="fontFamily"
                  value={fontFamily}
                >
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={'arial'}>Arial</MenuItem>
                  <MenuItem value={'roboto'}>Roboto</MenuItem>
                  <MenuItem value={'poppins'}>Poppins</MenuItem>
                </Select>
              </FormControl>
              <FormControl className={classes.formControl} fullWidth>
                <InputLabel id="textDecorationLabel">Text Decoration</InputLabel>
                <Select
                  onChange={(e) => handleTextDecorationChange(e)}
                  labelId="textDecorationLabel"
                  id="textDecoration"
                  value={textDecoration}
                >
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={'overline'}>Overline</MenuItem>
                  <MenuItem value={'line-through'}>Line-Through</MenuItem>
                  <MenuItem value={'underline'}>Underline</MenuItem>
                </Select>
              </FormControl>
              <FormControl className={classes.formControl} fullWidth>
                <InputLabel id="textTransformLabel">Text Transform</InputLabel>
                <Select
                  onChange={(e) => handleTextTransformChange(e)}
                  labelId="textTransformLabel"
                  id="textTransform"
                  value={textTransform}
                >
                  <MenuItem value="">
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={'lowercase'}>Lowercase</MenuItem>
                  <MenuItem value={'uppercase'}>Uppercase</MenuItem>
                  <MenuItem value={'capitalize'}>Capitalize</MenuItem>
                </Select>
              </FormControl>
            <TextField className={classes.field}
              onChange={(e) => handleSetComment(e.target.value)}
              label="Comment" 
              variant="outlined" 
              color="secondary"
              multiline
              rows={1}
              fullWidth
              id="comment"
            />

            <FormControl className={classes.field}>
              <FormLabel>Show this highlighter on the pane</FormLabel>
              <RadioGroup value={show} onChange={(e) => setShow(e.target.value)}>
                <FormControlLabel value={true} control={<Radio />} label="Yes" />
                <FormControlLabel value={false} control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>

            <Button
              type="submit" 
              color="secondary" 
              variant="contained"
              endIcon={<KeyboardArrowRightIcon />}>
              Submit
            </Button>
          </form> */}
        </ScrollView>
        )
      }else{
        if(mode == 'update'){
          return(
          <ScrollView>
    
          </ScrollView>
          )
        }else{
          if(mode == 'delete'){
            return(
            <ScrollView>
      
            </ScrollView>
            )
          }else{
            if(mode == 'matches'){
              return(
              <ScrollView>
                <View>
                  <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>MATCHES</Text>
                  {matches.length>0?matches.map((match, index) => (
                    <MatchCard key={'match'+match.id+match.position} index={index} match={match} handleMatches={handleMatches} handleStop={handleStop} handleDataCounter={handleDataCounter} handleSetCurrentPosition={handleSetCurrentPosition} rangesMatched={rangesMatched} rangesMatched2={rangesMatched2} rangesDataPartial={rangesDataPartial} handleSetModalOpen={handleSetModalOpen} displayUri={displayUri} item={item} items={items} options={options} remote={remote} content={content} initials={initials} highlighters={highlighters} />
                  )):null}
                </View>
              </ScrollView>
              )
            }else{
              if(mode == 'settings'){
                return(
                <ScrollView>
                  <View>
                    {/* <TouchableHighlight onPress={(e)=>{ if(formatting2){setFormatting(false);}else{setFormatting(false)} } }> */}
                    <TouchableHighlight onPress={(e)=>{ setMode('view'); } }>
                    <MaterialIcons 
                      name='arrow-back'//arrow-back//backspace
                      size={30} 
                      style={{ marginLeft: 5}}
                      // style={{...globalStyles.appBarButton, marginLeft: 5, color: colors.primary[9]}}
                    />
                    </TouchableHighlight>
                  </View>

                  <View style={{ marginBottom: 40 }}>
                    <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>FONT FAMILY</Text>
                    <SelectList 
                      setSelected={(val) => {setSelectedFontFamily(val); handleCustomFontFamily(val); }} 
                      data={dataFontFamily} 
                      save="value"
                      placeholder={selectedFontFamily}
                      search={false}
                      maxHeight={200}
                    />
                  </View>

                  <View style={{ marginBottom: 40 }}>
                    <Text style={ {fontSize: 24, backgroundColor: '#e3e3e3', textAlign: 'center'} }>FONT SIZE</Text>
                    <SelectList 
                      setSelected={(val) => {setSelectedFontSize(val); handleCustomFontSize(val); }}
                      data={dataFontSize} 
                      save="value"
                      placeholder={selectedFontSize}
                      search={false}
                      maxHeight={200}
                    />
                  </View>

                  <View style={{...globalStyles.checkboxContainer, backgroundColor: '#f6f6f6', textAlign: 'center', marginLeft: 15, marginBottom: 40}}>
                    <BouncyCheckbox
                      // isChecked={remote?true:false}
                      isChecked={initials.isContentFlow}
                      // text='All'
                      // textStyle={{fontSize: 24}}
                      onPress={(checked) => {handleClick(checked, 'isContentFlow');}}
                      size={24}
                      fillColor='#52be5b'
                      // unfillColor='transparent'
                      style={globalStyles.checkbox}
                    />
                    <View style={{flex: 1, flexDirection: 'row', width: '100%'}}>
                      <Text style={{...globalStyles.label, fontSize: 24}}>Is Content Flow</Text>
                    </View>
                  </View>

                  <View style={{...globalStyles.checkboxContainer, backgroundColor: '#f6f6f6', textAlign: 'center', marginLeft: 15, marginBottom: 40}}>
                    <BouncyCheckbox
                      // isChecked={remote?true:false}
                      isChecked={initials.isContentPartial}
                      // text='All'
                      // textStyle={{fontSize: 24}}
                      onPress={(checked) => {handleClick(checked, 'isContentPartial');}}
                      size={24}
                      fillColor='#52be5b'
                      // unfillColor='transparent'
                      style={globalStyles.checkbox}
                    />
                    <View style={{flex: 1, flexDirection: 'row', width: '100%'}}>
                      <Text style={{...globalStyles.label, fontSize: 24}}>Is Content Partial</Text>
                    </View>
                  </View>

                  {/* <View style={{...globalStyles.checkboxContainer, backgroundColor: '#f6f6f6', textAlign: 'center', marginLeft: 15, marginBottom: 40}}>
                    <BouncyCheckbox
                      // isChecked={remote?true:false}
                      isChecked={initials.useScrollView}
                      // text='All'
                      // textStyle={{fontSize: 24}}
                      onPress={(checked) => {handleClick(checked, 'useScrollView');}}
                      size={24}
                      fillColor='#52be5b'
                      // unfillColor='transparent'
                      style={globalStyles.checkbox}
                    />
                    <View style={{flex: 1, flexDirection: 'row', width: '100%'}}>
                      <Text style={{...globalStyles.label, fontSize: 24}}>Use Scroll View</Text>
                    </View>
                  </View> */}

                  {/* <View style={{...globalStyles.checkboxContainer, backgroundColor: '#f6f6f6', textAlign: 'center', marginLeft: 15, marginBottom: 40}}>
                    <BouncyCheckbox
                      // isChecked={remote?true:false}
                      isChecked={initials.isStyledTags}
                      // text='All'
                      // textStyle={{fontSize: 24}}
                      onPress={(checked) => {handleClick(checked, 'isStyledTags');}}
                      size={24}
                      fillColor='#52be5b'
                      // unfillColor='transparent'
                      style={globalStyles.checkbox}
                    />
                    <View style={{flex: 1, flexDirection: 'row', width: '100%'}}>
                      <Text style={{...globalStyles.label, fontSize: 24}}>Is Styled Tags</Text>
                    </View>
                  </View> */}

                  {/* <View style={{...globalStyles.checkboxContainer, backgroundColor: '#f6f6f6', textAlign: 'center', marginLeft: 15, marginBottom: 40}}>
                    <BouncyCheckbox
                      // isChecked={remote?true:false}
                      isChecked={initials.useLineByLine}
                      // text='All'
                      // textStyle={{fontSize: 24}}
                      onPress={(checked) => {handleClick(checked, 'useLineByLine');}}
                      size={24}
                      fillColor='#52be5b'
                      // unfillColor='transparent'
                      style={globalStyles.checkbox}
                    />
                    <View style={{flex: 1, flexDirection: 'row', width: '100%'}}>
                      <Text style={{...globalStyles.label, fontSize: 24}}>Use Line By Line</Text>
                    </View>
                  </View> */}
                  
                  {/* <View style={{marginBottom: 30}}>
                    <Text style={{...globalStyles.input, marginHorizontal: 4}}>{sliderValueIsContentFlow===2?'Voice: ' + sliderValueIsContentFlow:'Voice: ' + sliderValueIsContentFlow}</Text>
                    <Slider
                      style={{width: '90%', alignSelf: 'center'}}
                      minimumValue={0}
                      maximumValue={1}
                      step={1}
                      // value={initials.isContentFlow}
                      value={modalOpen?sliderValueIsContentFlow:0}
                      onValueChange={(value) => {handleClick(value); }}
                      // lowerLimit={0}
                      minimumTrackTintColor={colors.decor[14]}
                      maximumTrackTintColor={colors.decor[6]}
                      // minimumTrackTintColor="#FFFFFF"
                      // maximumTrackTintColor="#000000"
                    />
                    </View> */}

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

                </ScrollView>
                )
              }else{
                return(
                <ScrollView>
          
                </ScrollView>
                )
              }
            }
          }
        }
      }
    }
  };
  
  return (
    returnVal()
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