import { Button, Image } from 'react-native';
// import { createStackNavigator } from 'react-navigation-stack';//old way
import { createNativeStackNavigator } from '@react-navigation/native-stack';//new way
// import Home from '../screens/home';
// import ReviewDetails from '../screens/reviewDetails';
// import About from '../screens/about';
import Search2 from '../pages/Search2';
import Display2 from '../pages/Display2';
import About from '../pages/About';
import { globalStyles, images } from '../styles/global';

// const screens = {
//     Home: {
//         screen: Home,
//         navigationOptions: {
//             title: 'GameZone',
//         }
//     },
//     ReviewDetails: {
//         screen: ReviewDetails,
//         navigationOptions: {
//             title: 'Review Details'
//         }
//     }
// };

// const HomeStack = createStackNavigator(screens, {
//     defaultNavigationOptions: {
//         headerTintColor: '#444',
//         headerStyle: { backgroundColor: '#eee', height: 60 }
//     }
// });

const LogoTitle = () => {
    return (
      <Image
        style={{ width: 100, height: 100 }}
        resizeMode="contain"
        source={images.others.about}
      />
    );
}

const Stack = createNativeStackNavigator();
const HomeStack = () => {
    return (
        <Stack.Navigator screenOptions={ {headerShown: true, title: 'Title For All Screens', headerStyle: { backgroundColor: '#5a5757' }, headerTintColor: '#ff0000', headerTitleStyle: { fontWeight: 'bold'}} }>
            <Stack.Group>
                <Stack.Screen name="Search2" component={Search2}
                    options={{ title: 'Home Screen' }}
                />
                {/* <Stack.Screen name="ReviewDetails" component={ReviewDetails}
                    options={{ title: 'ReviewDetails Screen' }} />
                */}
                <Stack.Screen name="Display2" component={Display2}
                    options={{
                        headerTitle: (props) => <LogoTitle {...props} />,
                        headerRight: () => (
                        <Button
                            onPress={() => alert('This is a button!')}
                            title="Info"
                            color="#000000"
                        />
                        ),
                    }}
                />
            </Stack.Group>
            <Stack.Group screenOptions={ {presentation: 'modal'} }>
                <Stack.Screen name="About" component={About} initialParams={{name: 'Guest'}} />
            </Stack.Group>
        </Stack.Navigator>
    )
};

export default HomeStack;