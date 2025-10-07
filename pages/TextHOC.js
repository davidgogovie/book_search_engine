import React, {useEffect, useState} from 'react';
import { StyleSheet, View, Text, ScrollView, FlatList } from 'react-native';
import { globalStyles } from '../styles/global';

let keyText;

export default function TextHOC({ name, useScrollView, onLayoutMain2, view, currentView, options, handleResetTextHOC, children }) {
    // console.log('TextHOC' + currentView + 'chapter '+ options.chapter);
    // console.log(options);
    // if(children.props.ranges[0]&&children.props.ranges[0].onPress) console.log(children.props.ranges);
    // if(currentView.toLowerCase() === 'styled') console.log(currentView + ' count:' + children.props.ranges.length);
    // handleResetTextHOC(view, currentView);

    let offset = 0;
    let [chapter, setChapter] = useState(options.chapter);

    let result = () => children.props.ranges.map((item, index)=>{
        keyText = currentView + chapter + index;
        // console.log(index);
        // console.log(item);
        // console.log('---------------------------------------------');
        return <Text key={keyText} onLayout={(e)=>onLayoutMain2(e, index, item.start, item.end, options, view, currentView)} style={item.style} onPress={item.onPress?item.onPress:null}>{children.props.children.slice(item.start,item.end)}</Text>
    });

    // useEffect(() => {
    //     // result();
    // }, [chapter])

    return (
        useScrollView?
        <Text>
            {
                result()
            }
        </Text>
        :
        <FlatList
            style={{ flex: 1 }}
            ref={name}
            keyExtractor={item => chapter+item.start}
            //   getItemLayout={{ length: 50, offset: offset * index, index }}
            initialScrollIndex={offset}
            initialNumToRender={20}
            data={children.props.ranges}
            renderItem={({ item, index}) => {
                keyText = currentView + chapter + index;
                return (
                    <Text key={keyText} onLayout={(e)=>onLayoutMain2(e, index, item.start, item.end, options, view, currentView)} style={{...item.style, display: 'flex', flexDirection: 'row', flexWrap: 'wrap'}} onPress={item.onPress?item.onPress:null}>{children.props.children.slice(item.start,item.end)}</Text>
                )
            }}
            // // horizontal={true}
            // numColumns={2}
            // ItemSeparatorComponent={() => <Text> </Text>}
        />
    );
}


// export default function TextHOC({ name, useScrollView, onLayoutMain2, view, currentView, options, handleResetTextHOC, children }) {
//     // console.log('TextHOC' + currentView + 'chapter '+ options.chapter);
//     // console.log(options);
//     // if(children.props.ranges[0]&&children.props.ranges[0].onPress) console.log(children.props.ranges);
//     // if(currentView.toLowerCase() === 'styled') console.log(currentView + ' count:' + children.props.ranges.length);
//     // handleResetTextHOC(view, currentView);

//     let [chapter, setChapter] = useState(options.chapter);

//     let result = () => children.props.ranges.map((item, index)=>{
//         keyText = currentView + chapter + index;
//         // console.log(index);
//         // console.log(item);
//         // console.log('---------------------------------------------');
//         return <Text key={keyText} onLayout={(e)=>onLayoutMain2(e, index, item.start, item.end, options, view, currentView)} style={item.style} onPress={item.onPress?item.onPress:null}>{children.props.children.slice(item.start,item.end)}</Text>
//     });

//     // useEffect(() => {
//     //     // result();
//     // }, [chapter])

//     return (
//         <Text>
//         {
//             result()
//         }
//         </Text>
//     );
// }


// export default function TextHOC({ onLayoutMain2, view, view2, children }) {
//     console.log('TextHOC' + view2);
//     // if(children.props.ranges[0]&&children.props.ranges[0].onPress) console.log(children.props.ranges);
    
//     useEffect(() => {
//         console.log(view + '-' + view2);
//     }, [view2])

//     return (
//         <Text>
//         {
//             children.props.ranges.map((item, index)=><Text key={index} onLayout={(e)=>onLayoutMain2(e, index, item.start, item.end, view)} style={item.style} onPress={item.onPress?item.onPress:null}>{children.props.children.slice(item.start,item.end)}</Text>)
//         }
//         </Text>
//     );
// }



// export default function TextHOC({ onLayoutMain2, children }) {
//     // console.log('TextHOC');
//     // if(children.props.ranges[0]&&children.props.ranges[0].onPress) console.log(children.props.ranges);
//     return (
//         <Text>
//         {
//             children
//         }
//         </Text>
//     );
// }