import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Button, TouchableOpacity, FlatList, Modal,
  TouchableWithoutFeedback, Keyboard } from 'react-native';
import { globalStyles } from '../styles/global';
// import DocumentPicker from 'react-native-document-picker';
import * as DocumentPicker from 'expo-document-picker';

// const env = require('../env')
import env from '../env'

export default function UploadButton({ paragraphing, chapterPattern, paragraphPattern, paragraphPattern2, linesPerParagraph, paragraphsPerPage, pagePattern, getDetails, exportDb, importDb }) {
  const [singleFile, setSingleFile] = useState(null);

  // extracting text from pdf upload
  const extractText = async (uploadedFile, getDetails) => {
      const formData = new FormData();
      formData.append("myFile", uploadedFile.file);
    
      await fetch(`${env.url_local_server}/extract-text?paragraphing=`+paragraphing+`&chapterPattern=`+chapterPattern+`&paragraphPattern=`+paragraphPattern+`&paragraphPattern2=`+paragraphPattern2+`&linesPerParagraph=`+linesPerParagraph+`&paragraphsPerPage=`+paragraphsPerPage+`&pagePattern=`+pagePattern, {
        method: 'POST',
        body: formData
        // headers: {
        //   'Content-Type': 'multipart/form-data; ',
        // },
      }).then(response => {
        return response.json();
      }).then(extractedObj => {
        getDetails(extractedObj, uploadedFile)
      });
    
      // console.log(uploadedFile.value);
      // pdfjsLib.GlobalWorkerOptions.workerSrc ="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.1.81/build/pdf.worker.min.js";
      // const loadingTask = await pdfjsLib.getDocument('../public/BOOK15.pdf');
      // loadingTask.promise.then(doc => {
      //   console.log("This file has " + doc._pdfInfo.numPages + " pages");
      //   doc.getPage(1).then(page => {
      //     const myCanvas = document.getElementById('my_canvas');
      //     const context = myCanvas.getContext('2d');
      //     const viewport = page.getViewport(1);
      //     // myCanvas.width = viewport.width;
      //     // myCanvas.height = viewport.height;
      //     page.render({
      //       canvasContext: context,
      //       viewport: viewport
      //     });
      //   });
      // });
      
  }

  const selectFile = async () => {
    // Opening Document Picker to select one file
    // try {
      // console.log(DocumentPicker)
      // const res = await DocumentPicker.pick({
      const res = await DocumentPicker.getDocumentAsync({
        // Provide which type of file you want user to pick
        type: ['pdf/*']
        // There can me more options as well
        // DocumentPicker.types.allFiles
        // DocumentPicker.types.images
        // DocumentPicker.types.plainText
        // DocumentPicker.types.audio
        // DocumentPicker.types.pdf
      });
      // Printing the log realted to the file
      // console.log('res : ' + JSON.stringify(res));
      // Setting the state to show single file attributes
      setSingleFile(res);
      extractText(res, getDetails)
    // } catch (err) {
    //   setSingleFile(null);
    //   // Handling any exception (If any)
    //   if (DocumentPicker.isCancel(err)) {
    //     // If user canceled the document selection
    //     alert('Canceled');
    //   } else {
    //     // For Unknown Error
    //     alert('Unknown Error: ' + JSON.stringify(err));
    //     throw err;
    //   }
    // }
  };

  const handleUploadSave = (e) => {
    console.log('upload save')
    console.log(singleFile)
    extractText(singleFile, getDetails)
  }
  const handleUpload = (e) => {
    console.log('upload')
    //console.log(e.target.files[0])
  }
  return (
    <View>
      <TouchableOpacity
        // style={styles.buttonStyle}
        style={globalStyles.button}
        activeOpacity={0.5}
        onPress={selectFile}
        // onPress={importDb}
        id="contained-button-file"
      >
        <Text>Upload (PDF)</Text>
        {/* <Text style={styles.buttonTextStyle}>Select File</Text> */}
      </TouchableOpacity>
      {/* <TouchableOpacity
        style={globalStyles.button}
        activeOpacity={0.5}
        onPress={(e)=>handleUploadSave(e)}
      >
        <Text>Upload Book (PDF)</Text>
      </TouchableOpacity> */}

      <TouchableOpacity
        // style={styles.buttonStyle}
        style={globalStyles.button}
        activeOpacity={0.5}
        onPress={exportDb}
      >
        <Text>Export (Db)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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