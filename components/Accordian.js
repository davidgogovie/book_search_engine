import React, {useEffect, useState, Component} from 'react';
import { View, TouchableOpacity, TouchableHighlight, Text, StyleSheet, LayoutAnimation, Platform, UIManager} from "react-native";
import { globalStyles } from '../styles/global';
import { colors } from '../styles/colors';
// import { Colors } from './Colors';
import { MaterialIcons } from '@expo/vector-icons';
import Icon from "react-native-vector-icons/MaterialIcons";
// import { Avatar, Badge, withBadge } from 'react-native-elements';
import ChapterCard from '../components/ChapterCard'

let counter = 0;
export default function Accordian({ jumpTo, number, item, items, options, mainposition, mainpositionParent, more, initials, handleExpandedValues, handleExpandedValues2, searchTermP, handleSetSearchTermP, getContent, displayUri, toggleExpand3, global }){
    // console.log('accordian');
    // console.log('accordian: ' + 'more: ' + more + ' number: ' + number + ' mainposition: ' + mainposition + ' mainpositionParent: ' + mainpositionParent);
    // console.log(initials.expandedValues2);
    // console.log(item);
    // console.log(items);
    
    // let number2 = item.index;
    let number2 = number;
    let content;
    if(!more) content = getContent(item);
    let expandedValues = initials.expandedValues;
    let expandedValues2 = initials.expandedValues2;

    let currentCategoryItems;
    if(more){
        currentCategoryItems = expandedValues2[1];
        // currentCategoryItems = expandedValues2[1].filter(v=>v.category && v.category.toLowerCase() === item.category.toLowerCase());
    }else{
        currentCategoryItems = expandedValues2[1].filter(v=>v.category && v.category.toLowerCase() === item.category.toLowerCase());
    }
    // (initials.searchTermP.length === 0)

    let totalMatches = 0;
    let [data, setData] = useState(item.details);
    let [expanded, setExpanded] = useState(more?(searchTermP.length === 0?false:expandedValues2[0][number]):(searchTermP.length === 0?false:currentCategoryItems[number]));
    // let [expanded, setExpanded] = useState(more?expandedValues[0]:expandedValues[1]);
    // let [showItems, setShowItems] = useState(expandedValues2[0]===null || !expandedValues2[0].length>0?false:(!expanded?false:true));
    // let [showChapters, setShowChapters] = useState(expandedValues2[1]===null || !expandedValues2[1].length>0?false:(!expanded?false:true));
    let [showItems, setShowItems] = useState(expandedValues2[0]===null || !expandedValues2[0].length>0?false:true);
    let [showChapters, setShowChapters] = useState(expandedValues2[1]===null || !expandedValues2[1].length>0?false:true);
    let [showParagraphs, setShowParagraphs] = useState(expandedValues2[2]);
    let [showMatches, setShowMatches] = useState(expandedValues2[3]);
    // let [showItems, setShowItems] = useState(expandedValues[0]);
    // let [showChapters, setShowChapters] = useState(expandedValues[1]);
    // let [showParagraphs, setShowParagraphs] = useState(expandedValues[2]);
    // let [showMatches, setShowMatches] = useState(expandedValues[3]);

    // console.log(expandedValues2);
    // console.log(searchTermP.length);

    // console.log(mainpositionParent);
    if (Platform.OS === 'android') {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }

    const toggleExpand = (more, item, items, expanded, number)=>{
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        // setShowItems(!expanded);
        // setExpanded(!expanded);
        if(more){
            expandedValues2[0][number]=!expandedValues2[0][number];
        }else{
            // console.log('toggleExpand number: ' + number);
            // console.log(currentCategoryItems);
            // console.log(item);
            if(!searchTermP.length > 0 && !item.matches || !item.matches.length > 0 || !item.matches[0].matches.length > 0) handleSetSearchTermP([{id: item.id, value: item.name}], !currentCategoryItems[number2].open?'+':'-');
            // currentCategoryItems[number].open=!currentCategoryItems[number].open;
            // console.log(expandedValues2[1]);
            for(let i = 0; i < expandedValues2[1].length; i++){
                if(expandedValues2[1][i].category.toLowerCase() === item.category.toLowerCase()){
                    if(expandedValues2[1][i].id === item.id){
                        // expandedValues2[1][i].open = currentCategoryItems[number].open;
                        expandedValues2[1][i].open = !expandedValues2[1][i].open;
                    }
                }
            }

            // preserve chapters
            for(let i = 0; i < expandedValues2[4].length; i++){
                if(expandedValues2[4][i].category.toLowerCase() === item.category.toLowerCase()){
                    if(expandedValues2[4][i].id === item.id){
                        if(currentCategoryItems[number].open === true){
                            expandedValues2[4][i].chapters[0].open = true;
                        }else{
                            for(let j = 0; j < expandedValues2[4][i].chapters; j++){
                                expandedValues2[4][i].chapters[j].open = false;
                            }
                        }
                    }
                }
            };
            // console.log('---------after accordian toggle----------');
            // console.log(expandedValues2[4]);
            
        };
        // if(more){expandedValues[0]=!expanded;}else{if(!searchTermP.length>0 && !item.matches) handleSetSearchTermP([{id: item.id, value: item.name}]); expandedValues[1]=!expanded;};
        handleExpandedValues2([...expandedValues2]);
        // if(!more) if(!item.matches.length>0) displayUri(item, items, options, mainposition, -1, 'Display2');
    }
    // const toggleExpand = (more, item, items, expanded, number)=>{
    //     LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    //     // setShowItems(!expanded);
    //     setExpanded(!expanded);
    //     if(more){expandedValues2[0][number]=!expanded;}else{if(!searchTermP.length>0 && !item.matches || !item.matches.length>0 || !item.matches[0].matches.length>0) handleSetSearchTermP([{id: item.id, value: item.name}], !expanded?'+':'-'); expandedValues2[1][number]=!expanded;};
    //     // if(more){expandedValues[0]=!expanded;}else{if(!searchTermP.length>0 && !item.matches) handleSetSearchTermP([{id: item.id, value: item.name}]); expandedValues[1]=!expanded;};
    //     handleExpandedValues([...expandedValues2]);
    //     // if(!more) if(!item.matches.length>0) displayUri(item, items, options, mainposition, -1, 'Display2');
    // }
    // const toggleExpand = (displayUri, item, items, options, mainposition)=>{
    //     LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    //     // setShowItems(!expanded);
    //     setExpanded(!expanded);
    //     if(more){expandedValues2[0][number]=!expanded;}else{if(!searchTermP.length>0 && !item.matches || !item.matches.length>0 || !item.matches[0].matches.length>0) handleSetSearchTermP([{id: item.id, value: item.name}], !expanded?'+':'-'); expandedValues2[1][number]=!expanded;};
    //     // if(more){expandedValues[0]=!expanded;}else{if(!searchTermP.length>0 && !item.matches) handleSetSearchTermP([{id: item.id, value: item.name}]); expandedValues[1]=!expanded;};
    //     handleExpandedValues([...expandedValues2]);
    //     // if(!more) if(!item.matches.length>0) displayUri(item, items, options, mainposition, -1, 'Display2');
    // }

    const toggleExpand2 = (displayUri, item, items, options, mainposition)=>{
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        // setShowItems(!expanded);
        setExpanded(!expanded);
        if(more){expandedValues2[0][number]=!expanded;}else{if(!searchTermP.length>0 && !item.matches || !item.matches.length>0 || !item.matches[0].matches.length>0) handleSetSearchTermP([{id: item.id, value: item.name}], !expanded?'+':'-'); expandedValues2[1][number]=!expanded;};
        // if(more){expandedValues[0]=!expanded;}else{if(!searchTermP.length>0 && !item.matches) handleSetSearchTermP([{id: item.id, value: item.name}]); expandedValues[1]=!expanded;};
        // handleExpandedValues([...expandedValues2]);
        // if(!more) if(!item.matches.length>0) displayUri(item, items, options, mainposition, -1, 'Display2');
    }

    // useEffect(() => {
    //     // console.log('useEffectAccordian');
    // }, [counter, showItems, showChapters, showParagraphs, showMatches])

    // useEffect(() => {
    //     console.log('accordian useeffect dependencies for expanded');
    //     toggleExpand(more, item, items, expanded, number);
    // }, [expanded])

    // useEffect(() => {
    //     console.log('accordian useeffect dependencies for expandedValues2');
    //     toggleExpand(more, item, items, expanded, number);
    // }, [expandedValues2[1]])

    // useEffect(() => {
    //     console.log('accordian useeffect dependencies for searchTermP.length');
    //     if(searchTermP.length === 0) toggleExpand2(displayUri, item, items, options, mainposition);
    // }, [searchTermP.length])

    return (
        // (showItems && items.matches === null) || (showItems && items.matches !== null && item.matches&&item.matches.length>0)?
        <View style={mainpositionParent===-1?{marginBottom: 2, borderBottomWidth: 0, borderBottomColor: colors.border[3]}:{marginBottom: 2}}>
            <TouchableHighlight style={mainpositionParent===-1?(mainposition%2!==0?styles.row:styles.row2):(mainpositionParent%2!==0?styles.row:styles.row2)} onPress={()=>{ toggleExpand(more, item, items, expanded, number); }}>
                <View style={mainpositionParent===-1?{flex: 1, flexDirection: 'column', borderLeftWidth: 1}:{flex: 1, flexDirection: 'column', marginLeft: 0}}>
                    <View style={{flex: 1, flexDirection: 'row'}}>
                        {mainpositionParent===-1?
                            // <View style={{flexDirection: 'row'}}>
                            //     <Text style={{...styles.number, marginRight: 5, paddingHorizontal: 5}}>{mainpositionParent===-1?mainposition+1:String(mainpositionParent+1)+'.'+String(mainposition+1)}</Text>
                            // </View>
                            <View style={mainpositionParent===-1?{...styles.titleV}:{...styles.title2V}}>
                                <View style={mainpositionParent===-1?{...styles.titleV, flexDirection: 'row', justifyContent: 'space-between'}:{...styles.title2V, flexDirection: 'row', justifyContent: 'space-between'}}>
                                    <Text style={{...styles.number}}>{mainpositionParent===-1?mainposition+1:String(mainpositionParent+1)+'.'+String(mainposition+1)}</Text>
                                    <View style={mainpositionParent===-1?{...styles.titleV, marginLeft: 10, flexDirection: 'row', justifyContent: 'space-between'}:{...styles.title2V, marginLeft: 10, flexDirection: 'row', justifyContent: 'space-between'}} >
                                        <Text style={mainpositionParent===-1?{...styles.title, fontSize: 30}:{...styles.title2}}>{item.name}</Text>
                                        <View>
                                            <View style={mainpositionParent===-1?{flex: 1, flexDirection: 'row'}:{flex: 1, flexDirection: 'row'}}>
                                                {items.map(item => item.matches&&item.matches.length>0?item.matches[0].matches.length:0).forEach(v => totalMatches = totalMatches + v)}
                                                <Text style={{display: totalMatches>0?'flex':'none', ...styles.match, fontWeight:'bold' }}>{totalMatches}</Text>
                                                {/* <Icon name={mainpositionParent===-1?(expanded ? 'remove' : 'add'):(expanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down')} size={28} color={mainpositionParent===-1?colors.decor[5]:colors.decor[5]} />*/}
                                                <Icon name={mainpositionParent===-1?(expandedValues2[0][number]?'remove':'add'):(currentCategoryItems[number2].open?'keyboard-arrow-up':'keyboard-arrow-down')} size={28} color={mainpositionParent===-1?colors.decor[5]:colors.decor[5]} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                                {/* <View style={{flex: 1, flexDirection: 'column', flexWrap: 'nowrap'}}>
                                    {items.map(item => item.matches&&item.matches.length>0?item.matches[0].matches.length:0).forEach(v => totalMatches = totalMatches + v)}
                                    <View style={{display: totalMatches>0?'flex':'none', flex: 1, flexDirection: 'row'}}>
                                        <Text style={{...styles.match}}>{totalMatches>0?'matches in total: ':null}</Text>
                                        <Text style={{...styles.match, backgroundColor: colors.secondary[10], fontWeight:'bold' }}>{totalMatches}</Text>
                                    </View>
                                </View> */}
                            </View>
                            :
                            // <View style={{flexDirection: 'row'}}>
                            //     <Text style={{...styles.number, marginRight: 5, paddingHorizontal: 5}}>{mainpositionParent===-1?mainposition+1:String(mainpositionParent+1)+'.'+String(mainposition+1)}</Text>
                            // </View>
                            <View style={mainpositionParent===-1?{...styles.title2V}:{...styles.titleV}}>
                                {/* <View style={mainpositionParent===-1?{...styles.titleV, flexDirection: 'row', justifyContent: 'space-between'}:{...styles.title2V, flexDirection: 'row', justifyContent: 'space-between'}}>
                                    <Text style={{...styles.number}}>{mainpositionParent===-1?mainposition+1:String(mainpositionParent+1)+'.'+String(mainposition+1)}</Text>
                                    <Text style={mainpositionParent===-1?{...styles.title}:{...styles.title2}}>{item.name}</Text>
                                    <Icon name={mainpositionParent===-1?(expanded ? 'remove' : 'add'):(expanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down')} size={28} color={mainpositionParent===-1?colors.decor[5]:colors.decor[5]} />                             
                                </View> */}
                                <View style={mainpositionParent===-1?{...styles.titleV, flexDirection: 'row', justifyContent: 'space-between'}:{...styles.title2V, flexDirection: 'row', justifyContent: 'space-between'}}>
                                    <Text style={{...styles.number2}}>{mainpositionParent===-1?mainposition+1:String(mainpositionParent+1)+'.'+String(mainposition+1)}</Text>
                                    <View style={mainpositionParent===-1?{...styles.titleV, flexDirection: 'row', justifyContent: 'space-between'}:{...styles.title2V, flexDirection: 'row', justifyContent: 'space-between'}}>
                                        <Text style={mainpositionParent===-1?{...styles.title}:{...styles.title2}}>{item.name}</Text>
                                        <View>
                                            <View style={mainpositionParent===-1?{flex: 1, flexDirection: 'row'}:{flex: 1, flexDirection: 'row'}}>
                                                <Text style={{display: item.matches&&item.matches.length>0?'flex':'none', ...styles.match2, fontWeight:'bold' }}>{item.matches&&item.matches.length>0?item.matches[0].matches.length:null}</Text>
                                                {/* <Icon name={mainpositionParent===-1?(expanded ? 'remove' : 'add'):(expanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down')} size={28} color={mainpositionParent===-1?colors.decor[5]:colors.decor[5]} /> */}
                                                <Icon name={mainpositionParent===-1?(expandedValues2[0][number]?'remove':'add'):(currentCategoryItems[number2]&&currentCategoryItems[number2].open?'keyboard-arrow-up':'keyboard-arrow-down')} size={28} color={mainpositionParent===-1?colors.decor[5]:colors.decor[5]} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                                <View style={{flex: 1, flexDirection: 'column', flexWrap: 'nowrap'}}>
                                    <View style={{flex: 1, marginBottom: 2}}>
                                        <Text numberOfLines={1} style={{...styles.date2}}>{item.title?item.title:null}</Text>
                                        {/* <Text style={{...styles.date, fontWeight:'bold'}}>{item.title?item.title.slice(0,25):null}</Text> */}
                                    </View>
                                    <View style={{display: item.date?'flex':'none', flex: 1, flexDirection: 'row'}}>
                                        <Text style={{...styles.date2}}>{item.date?item.date:null}</Text>
                                        <Text style={{...styles.date2}}>{item.place?item.place:null}</Text>
                                        <Text style={{...styles.date2}}>{item.duration?'dur: '+item.duration:null}</Text>
                                    </View>
                                    {/* <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap'}}>
                                        <Text style={{...styles.details}}>{item.details.toString().trim().slice(0,30)}</Text>
                                    </View> */}
                                    {/* <View style={{display: item.matches&&item.matches.length>0?'flex':'none', flex: 1, flexDirection: 'row'}}>
                                        <Text style={{...styles.match}}>{item.matches&&item.matches.length>0?'matches: ':null}</Text>
                                        <Text style={{...styles.match, backgroundColor: colors.secondary[10], fontWeight:'bold' }}>{item.matches&&item.matches.length>0?item.matches[0].matches.length:null}</Text>
                                        <Badge
                                            value={}
                                            // value="99+"
                                            status="primary"
                                            containerStyle={{ position: 'absolute', top: -4, right: 10 }}
                                        />
                                    </View> */}
                                </View>
                            </View>
                        }
                    </View>
                    {/* {mainpositionParent===-1?
                    :
                    } */}
                </View>
            </TouchableHighlight>


            {!more && currentCategoryItems[number2] && currentCategoryItems[number2].open?<ChapterCard jumpTo={jumpTo} number={number} more={more} expandedValues={expandedValues} expandedValues2={expandedValues2} handleExpandedValues={handleExpandedValues} handleExpandedValues2={handleExpandedValues2} searchTermP={searchTermP} handleSetSearchTermP={handleSetSearchTermP} getContent={getContent} content={content} displayUri={displayUri} item={item} items={items} options={options} mainposition={mainposition} global={global} />:null}
            <View style={styles.parentHr}/>
            
            {
                expandedValues2[0][number] &&
                more?
                    // (showItems && items.matches === null) || (showItems && items.matches !== null && item.matches&&item.matches.length>0)?
                    <View>
                        {items.map(( item, index ) => (
                        ((item.matches&&!item.matches.length>0) || (item.matches&&item.matches.length>0&&item.matches[0].matches.length>0))?
                        <Accordian
                            key={index}
                            jumpTo={jumpTo}
                            number={index}
                            item= {item}
                            items= {items}
                            options = {options}
                            mainposition= {index}
                            mainpositionParent={mainposition}
                            more={false}
                            // expandedValues={expandedValues}
                            // expandedValues2={expandedValues2}
                            initials={initials}
                            handleExpandedValues={handleExpandedValues}
                            handleExpandedValues2={handleExpandedValues2}
                            searchTermP={searchTermP}
                            handleSetSearchTermP={handleSetSearchTermP}
                            // data= {details}
                            // matches= {matches}
                            getContent={getContent}
                            displayUri={displayUri}
                            toggleExpand3={toggleExpand3}
                            global={global}
                        />
                        :null
                        ))}
                    </View>
                    // :null
                :
                    item.matches&&item.matches.length>0?
                    null
                    // <View style={{...styles.child, marginVertical: 5, flexDirection: 'column'}}>
                    //     <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                    //     {item.matches.length>0?item.matches[0].matches.map(({ match, start, end, position, id, title, page, paragraph }, index) => (
                    //         <View key={index} style={styles.childItem}>
                    //             <TouchableOpacity onPress={()=>{ displayUri(item, items, {chapter: -1, paragraph: -1, chapterParagraph: -1, chapterParagraphs: []}, mainposition, index, 'Display2'); } }>
                    //                 <Text>{ index+1+'. '+(item.matches.length>0?'Pg '+page+' : P '+paragraph:null) }</Text>
                    //             </TouchableOpacity>
                    //         </View>
                    //     )):null}
                    //     </View>
                    // </View>
                    :null
            }
        </View>
        // :null
     )

}

const styles = StyleSheet.create({
    number:{
        fontSize: 24,
        // fontWeight:'bold',
        color: colors.decor[5],
    },
    number2:{
        fontSize: 24,
        // fontWeight:'bold',
        // color: colors.primary[10],
        color: colors.decor[5],
    },
    title:{
        fontSize: 24,
        // fontWeight:'bold',

        // color: colors.primary[4],
        color: colors.decor[5],
        backgroundColor: colors.decor[1],
        // borderWidth: 1,
        borderRadius: 6,
    },
    titleV:{
        // fontSize: 24,
        // fontWeight:'bold',

        flex: 1,
        // flexDirection: 'row', justifyContent: 'space-between',
        color: colors.decor[5],
        backgroundColor: colors.decor[1],
        // borderWidth: 1,
        borderRadius: 6,
    },
    title2:{
        fontSize: 24,
        // fontWeight:'bold',

        // color: colors.primary[10],
        color: colors.decor[5],
        // backgroundColor: colors.decor[2],
        // backgroundColor: colors.decor[1],
        backgroundColor: colors.decor[10],
        // borderWidth: 1,
        borderRadius: 6,
    },
    title2V:{
        // fontSize: 24,
        // fontWeight:'bold',

        flex: 1,
        // flexDirection: 'row', justifyContent: 'space-between',
        // color: colors.primary[10],
        color: colors.decor[5],
        // backgroundColor: colors.decor[2],
        // backgroundColor: colors.decor[1],
        backgroundColor: colors.decor[10],
        // borderWidth: 1,
        borderRadius: 6,
    },
    match:{
        fontSize: 18,
        // fontWeight:'bold',
        color: colors.decor[5],
    },
    match2:{
        fontSize: 18,
        // fontWeight:'bold',
        // color: colors.primary[10],
        color: colors.decor[5],
    },
    date:{
        fontSize: 18,
        // fontWeight:'bold',
        color: colors.decor[5],
        backgroundColor: colors.decor[2],
        marginHorizontal: 4,
    },
    date2:{
        fontSize: 18,
        // fontWeight:'bold',
        color: colors.decor[5],
        // color: colors.primary[10],
        // backgroundColor: colors.decor[1],
        backgroundColor: colors.decor[10],
        // backgroundColor: colors.decor[2],
        marginHorizontal: 4,
    },
    details:{
        fontSize: 18,
        // fontWeight:'bold',
        color: colors.decor[5],
        // borderLeftWidth: 1,
        // borderStyle: 'dotted',
    },
    details2:{
        fontSize: 18,
        // fontWeight:'bold',
        color: colors.primary[10],
        // borderLeftWidth: 1,
        // borderStyle: 'dotted',
    },
    row:{
        flexDirection: 'row',
        justifyContent:'space-between',
        // height:56,
        // paddingLeft:25,
        // paddingRight:18,
        alignItems: 'baseline',

        // borderWidth: 1,
        // borderColor: '#dddddd',
        // borderRadius: 10,

        // backgroundColor: '#caa7a7',
        backgroundColor: colors.secondary[15],
        // backgroundColor: '#c0c0c0',
    },
    row2:{
        flexDirection: 'row',
        justifyContent:'space-between',
        // height:56,
        // paddingLeft:25,
        // paddingRight:18,
        alignItems: 'baseline',

        // borderWidth: 1,
        // borderColor: '#dddddd',
        // borderRadius: 10,
        backgroundColor: colors.secondary[16],
        // backgroundColor: '#c0c0c0',
    },
    parentHr:{
        height:1,
        color: '#ffffff',
        width:'100%'
    },
    child:{
        // backgroundColor: '#ffffff',
        flexDirection: 'row',
        flexWrap: 'wrap',
        // padding:16,
    },
    childMore:{
        // backgroundColor: '#ffffff',
        // flexDirection: 'column',
        // flexWrap: 'wrap',
        // padding:16,
        flexDirection: 'row',
        justifyContent:'space-between',
        backgroundColor: colors.secondary[15],
    },
    childMore2:{
        // backgroundColor: '#ffffff',
        // flexDirection: 'column',
        // flexWrap: 'wrap',
        // padding:16,
        flexDirection: 'row',
        justifyContent:'space-between',
        backgroundColor: colors.secondary[16],
    },
    childItem:{
        flexDirection: 'row',
        justifyContent:'space-between',
        borderStyle: 'dashed',
        borderRightWidth: 1,
        padding:2,
        // margin:2,
        // backgroundColor: '#c0c0c0',
    },
});



// export default class Accordian extends Component{
    
//     constructor(props) {
//         super(props);
//         // let { id, title, details, date, place, duration, matches, icon, path } = item;
//         this.state = { 
//           data: this.props.item.details,
//           expandedValues : this.props.expandedValues,
//           expanded : this.props.more?this.props.expandedValues[0]:this.props.expandedValues[1],
//           more: this.props.more,
//         }
        
//         if (Platform.OS === 'android') {
//             UIManager.setLayoutAnimationEnabledExperimental(true);
//         }
//     }
//     componentDidMount(){
//         console.log('componentDidMount');
//     }
  
//   render() {

//     return (
//        <View style={this.props.mainpositionParent===-1?{marginBottom: 2, borderBottomWidth: 0, borderBottomColor: '#e3e3e3'}:{marginBottom: 2}}>
//             <TouchableOpacity ref={this.accordian} style={this.props.mainpositionParent===-1?(this.props.mainposition%2!==0?styles.row:styles.row2):(this.props.mainpositionParent%2!==0?styles.row:styles.row2)} onPress={()=>{ this.toggleExpand(this.props.displayUri, this.props.item, this.props.items, this.props.options, this.props.mainposition); }}>
//                 <View style={this.props.mainpositionParent===-1?{flex: 1, flexDirection: 'column', borderLeftWidth: 1}:{flex: 1, flexDirection: 'column', borderLeftWidth: 1, marginLeft: 0}}>
//                     <View style={{flex: 1, flexDirection: 'row'}}>
//                         {this.props.mainpositionParent===-1?
//                         <View style={{flexDirection: 'row'}}>
//                             <Text style={{...styles.number, marginRight: 5, paddingHorizontal: 5}}>{this.props.mainpositionParent===-1?this.props.mainposition+1:String(this.props.mainpositionParent+1)+'.'+String(this.props.mainposition+1)}</Text>
//                             <MaterialIcons 
//                                 name='category' 
//                                 size={24} 
//                                 style={{...globalStyles.appBarButton2, color: '#9c1f32', alignSelf: 'baseline'}}
//                                 // onPress={() => setModalOpen(true)} 
//                             />
//                         </View>
//                         :
//                         <View style={{flexDirection: 'row'}}>
//                             <Text style={{...styles.number, marginRight: 5, paddingHorizontal: 5}}>{this.props.mainpositionParent===-1?this.props.mainposition+1:String(this.props.mainpositionParent+1)+'.'+String(this.props.mainposition+1)}</Text>
//                             {/* <MaterialIcons 
//                                 name='library-books' 
//                                 size={24} 
//                                 style={{...globalStyles.appBarButton2, color: '#979797', alignSelf: 'baseline'}}
//                                 // onPress={() => setModalOpen(true)} 
//                             /> */}
//                         </View>
//                         }
//                         <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between'}}>
//                             <Text style={this.props.mainpositionParent===-1?{...styles.title}:{...styles.title2}}>{this.props.item.name}</Text>
//                             <Icon name={this.props.mainpositionParent===-1?(this.state.expanded ? 'remove' : 'add'):(this.state.expanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down')} size={28} color={this.props.mainpositionParent===-1?'#9c1f32':'#979797'} />
//                         </View>
//                     </View>
//                     {this.props.mainpositionParent===-1?
//                     null
//                     :
//                     <View style={{flex: 1, flexDirection: 'column', flexWrap: 'nowrap'}}>
//                         <View style={{flex: 1, marginBottom: 2}}>
//                             <Text numberOfLines={1} style={{...styles.date, fontWeight:'bold'}}>{this.props.item.title?this.props.item.title:null}</Text>
//                             {/* <Text style={{...styles.date, fontWeight:'bold'}}>{this.props.item.title?this.props.item.title.slice(0,25):null}</Text> */}
//                         </View>
//                         <View style={{flex: 1, flexDirection: 'row'}}>
//                             <Text style={{...styles.date}}>{this.props.item.date?this.props.item.date:null}</Text>
//                             <Text style={{...styles.date}}>{this.props.item.place?this.props.item.place:null}</Text>
//                             <Text style={{...styles.date}}>{this.props.item.duration?'dur: '+this.props.item.duration:null}</Text>
//                         </View>
//                         {/* <View style={{flex: 1, flexDirection: 'row', flexWrap: 'wrap'}}>
//                             <Text style={{...styles.details}}>{this.props.item.details.toString().trim().slice(0,30)}</Text>
//                         </View> */}
//                         <View style={{flex: 1, flexDirection: 'row'}}>
//                             {/* <Text style={{...styles.match}}>{this.props.item.matches.length>0?'Search:':null}</Text> 
//                             <Text style={{...styles.match}}>{this.props.item.matches.length>0 && this.props.item.matches[0].matches[0]?this.props.item.matches[0].matches[0].match:null}</Text> */}
//                             <Text style={{...styles.match}}>{this.props.item.matches&&this.props.item.matches.length>0?'matches: ':null}</Text>
//                             <Text style={{...styles.match, backgroundColor: '#93e7bd', fontWeight:'bold' }}>{this.props.item.matches&&this.props.item.matches.length>0?this.props.item.matches[0].matches.length:null}</Text>
//                             {/* <Badge
//                                 value={}
//                                 // value="99+"
//                                 status="primary"
//                                 containerStyle={{ position: 'absolute', top: -4, right: 10 }}
//                             /> */}
//                         </View>
                        
                        
                        
//                     </View>
//                     }
//                 </View>
//             </TouchableOpacity>
//             {this.state.expanded?<ChapterCard expandedValues={this.props.expandedValues} handleExpandedValues={this.props.handleExpandedValues} displayUri={this.props.displayUri} item={this.props.item} items={this.props.items} options={this.props.options} mainposition={this.props.mainposition} />:null}
//             <View style={styles.parentHr}/>
//             {
//                 this.state.expanded &&
//                 this.props.more?
//                 <View>
//                     {this.props.items.map(( item, index ) => (
//                     <Accordian
//                         key={index}
//                         item= {item}
//                         items= {this.props.items}
//                         options = {this.props.options}
//                         mainposition= {index}
//                         mainpositionParent={this.props.mainposition}
//                         more={false}
//                         expandedValues={this.state.expandedValues}
//                         handleExpandedValues={this.props.handleExpandedValues}
//                         // data= {details}
//                         // matches= {matches}
//                         displayUri={this.props.displayUri}
//                     />
//                     ))}
//                 </View>
//                 :
//                 this.props.item.matches&&this.props.item.matches.length>0?
//                 null
//                 // <View style={{...styles.child, marginVertical: 5, flexDirection: 'column'}}>
//                 //     <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
//                 //     {this.props.item.matches.length>0?this.props.item.matches[0].matches.map(({ match, start, end, position, id, title, page, paragraph }, index) => (
//                 //         <View key={index} style={styles.childItem}>
//                 //             <TouchableOpacity onPress={()=>{ this.props.displayUri(this.props.item, this.props.items, {chapter: -1, paragraph: -1}, this.props.mainposition, index, 'Display2'); } }>
//                 //                 <Text>{ index+1+'. '+(this.props.item.matches.length>0?'Pg '+page+' : P '+paragraph:null) }</Text>
//                 //             </TouchableOpacity>
//                 //         </View>
//                 //     )):null}
//                 //     </View>
//                 // </View>
//                 :null
//             }
            
//        </View>
//     )
//   }

//   toggleExpand=(displayUri, item, items, options, mainposition)=>{
//     LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//     this.setState({expanded : !this.state.expanded});
//     this.props.more?this.props.expandedValues[0]=!this.state.expanded:this.props.expandedValues[1]=!this.state.expanded;
//     this.props.handleExpandedValues([...this.props.expandedValues]);
//     // if(!this.props.more) if(!item.matches.length>0) displayUri(item, items, options, mainposition, -1, 'Display2');
//   }

// }