import React, {Component} from 'react';
import { View, TouchableOpacity, Text, StyleSheet, LayoutAnimation, Platform, UIManager} from "react-native";
import { globalStyles } from '../styles/global';
// import { Colors } from './Colors';
import { MaterialIcons } from '@expo/vector-icons';
import Icon from "react-native-vector-icons/MaterialIcons";
// import { Avatar, Badge, withBadge } from 'react-native-elements';

export default class Accordian extends Component{
    
    constructor(props) {
        super(props);
        // let { id, title, details, date, place, duration, matches, icon, path } = item;
        this.state = { 
          data: this.props.item.details,
          expanded : false,
        }
        
        if (Platform.OS === 'android') {
            UIManager.setLayoutAnimationEnabledExperimental(true);
        }
    }
  
  render() {

    return (
       <View style={{ marginBottom: 2}}>
            <TouchableOpacity ref={this.accordian} style={this.props.mainposition%2!==0?styles.row:styles.row2} onPress={()=>this.toggleExpand(this.props.displayUri, this.props.item, this.props.items, this.props.mainposition)}>
                <View style={{flex: 1, flexDirection: 'column'}}>
                    <View style={{flex: 1, flexDirection: 'row'}}>
                        <Text style={{...styles.number, marginRight: 5, paddingHorizontal: 5, borderWidth: 1, borderRadius: 10}}>{this.props.mainposition+1}</Text>
                        <MaterialIcons 
                            name='library-books' 
                            size={24} 
                            style={{...globalStyles.appBarButton2, color: '#979797', alignSelf: 'baseline'}}
                            // onPress={() => setModalOpen(true)} 
                        />
                        <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between'}}>
                            <Text style={{...styles.title}}>{this.props.item.title}</Text>
                            <Icon name={this.state.expanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down'} size={24} color={'#979797'} />
                        </View>
                    </View>
                    <View style={{flex: 1, flexDirection: 'column'}}>
                        <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap'}}>
                            <Text style={{...styles.date}}>{this.props.item.title}</Text>
                        </View>
                        <View style={{flex: 1, flexDirection: 'row'}}>
                            <Text style={{...styles.date}}>{this.props.item.date}</Text>
                            <Text style={{...styles.date}}>{this.props.item.place}</Text>
                            <Text style={{...styles.date}}>{this.props.item.duration}</Text>
                        </View>
                        {/* <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap'}}>
                            <Text style={{...styles.details}}>{this.props.item.details.toString().trim().slice(0,30)}</Text>
                        </View> */}
                        <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between'}}>
                            <Text style={{...styles.match}}>{this.props.item.matches.length>0 && this.props.item.matches[0].matches[0]?this.props.item.matches[0].matches[0].match:null}</Text> 
                            <Text style={{...styles.match}}>{this.props.item.matches.length>0?this.props.item.matches[0].matches.length:null}</Text>
                            {/* <Badge
                                value={}
                                // value="99+"
                                status="primary"
                                containerStyle={{ position: 'absolute', top: -4, right: 10 }}
                            /> */}
                        </View>
                        
                        
                    </View>
                </View>
            </TouchableOpacity>
            <View style={styles.parentHr}/>
            {
                this.state.expanded &&
                <View style={styles.child}>
                    {this.props.item.matches.length>0?this.props.item.matches[0].matches.map(({ match, start, end, position, id, title, page, paragraph }, index) => (
                        <View key={index} style={styles.childRow}>
                            <TouchableOpacity onPress={()=>{ this.props.displayUri(this.props.item, this.props.items, this.props.mainposition, index, 'Display2'); } }>
                                <Text>{ index+1+'. '+(this.props.item.matches.length>0?page+' : '+paragraph:null) }</Text>
                            </TouchableOpacity>
                        </View>
                    )):null}
                    {/* <Text>{this.props.data}</Text> */}
                </View>
            }
            
       </View>
    )
  }

  toggleExpand=(displayUri, item, items, mainposition)=>{
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    this.setState({expanded : !this.state.expanded});
    if(!item.matches.length>0) displayUri(item, items, mainposition, -1, 'Display2');
  }

}

const styles = StyleSheet.create({
    number:{
        fontSize: 20,
        fontWeight:'bold',
        color: '#979797',
    },
    title:{
        fontSize: 24,
        fontWeight:'bold',
        color: '#979797',
    },
    match:{
        fontSize: 18,
        // fontWeight:'bold',
        color: '#979797',
    },
    date:{
        fontSize: 18,
        fontWeight:'bold',
        color: '#979797',
    },
    details:{
        fontSize: 18,
        // fontWeight:'bold',
        color: '#979797',
        // borderLeftWidth: 1,
        // borderStyle: 'dotted',
    },
    row:{
        flexDirection: 'row',
        justifyContent:'space-between',
        // height:56,
        // paddingLeft:25,
        // paddingRight:18,
        // alignItems:'center',

        // borderWidth: 1,
        // borderColor: '#dddddd',
        // borderRadius: 10,

        // backgroundColor: '#caa7a7',
        backgroundColor: '#eeeeee',
        // backgroundColor: '#c0c0c0',
    },
    row2:{
        flexDirection: 'row',
        justifyContent:'space-between',
        // height:56,
        // paddingLeft:25,
        // paddingRight:18,
        // alignItems:'center',

        // borderWidth: 1,
        // borderColor: '#dddddd',
        // borderRadius: 10,
        backgroundColor: '#f3f3f3',
        // backgroundColor: '#c0c0c0',
    },
    parentHr:{
        height:1,
        color: '#ffffff',
        width:'100%'
    },
    child:{
        backgroundColor: '#ffffff',
        flexDirection: 'row',
        flexWrap: 'wrap',
        // padding:16,
    },
    childRow:{
        flexDirection: 'row',
        justifyContent:'space-between',
        // height:56,
        padding:5,
        // paddingRight:18,
        // alignItems:'center',
        borderWidth: 1,
        // borderTopColor: '#dddddd',
        borderColor: '#caa7a7',
        borderRadius: 10,
        // backgroundColor: '#c0c0c0',
    },
});