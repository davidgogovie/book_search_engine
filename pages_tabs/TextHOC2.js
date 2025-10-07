import React, {useEffect, useState} from 'react';
import { StyleSheet, View, Text, ScrollView, FlatList } from 'react-native';
import { globalStyles } from '../styles/global';

let keyText;

// export default function TextHOC2({ key, ref, onLayout, onLongPress, children }) {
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


// export default function TextHOC2({ key, ref, onLayout, onLongPress, children }) {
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

// const TextHOC2 = React.forwardRef(
//     ({ key2, ref2, onLayout, onLongPress, children }) => {
//         // console.log('TextHOC');
//         // console.log(key2);
//         // console.log(ref2);
//         // console.log(onLayout);
//         // console.log(onLongPress);
        
//         // ref2(ref2);
//         // onLayout(ref2);

//         return (
//             <Text key={key2} ref={ref2} onLayout={onLayout} onLongPress={onLongPress}>
//             {
//                 children
//             }
//             </Text>
//         );
//     }
// );
// export default TextHOC2

export default function TextHOC2({ key2, ref2, onLayout, onLongPress, children }) {
    // console.log('TextHOC');
    // console.log(key2);
    // console.log(ref2);
    // console.log(onLayout);
    // console.log(onLongPress);
    // console.log(children.props.children);
    // console.log(children.props.children[1].props.children);

    // let sentence = children.props.children.map(child => child.props&&child.props.children?child.props.children:null).join('');
    // console.log(sentence);
    
    // ref2();
    // onLayout();

    return (
        <Text key={key2} ref={ref2} onLayout={onLayout} onLongPress={onLongPress} collapsable={false}>
        {
            children
        }
        </Text>
    );
}