// import { createStackNavigator } from 'react-navigation-stack';//old way
import { createNativeStackNavigator } from '@react-navigation/native-stack';//new way
// import About from '../screens/about';
import About from '../pages/About';

// const screens = {
//     About: {
//         screen: About,
//         navigationOptions: {
//             title: 'About GameZone',
//         }
//     }
// };

// const AboutStack = createStackNavigator(screens, {
//     defaultNavigationOptions: {
//         headerTintColor: '#444',
//         headerStyle: { backgroundColor: '#eee', height: 60 }
//     }
// });

const Stack = createNativeStackNavigator();
const AboutStack = () => {
    return (
        <Stack.Navigator screenOptions={ {headerShown: true} }>
            <Stack.Group>
                <Stack.Screen name="About" component={About} initialParams={{name: 'Guest'}}>

                </Stack.Screen>
            </Stack.Group>
        </Stack.Navigator>
    )
};
    
export default AboutStack;