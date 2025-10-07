import { StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export const globalStyles = StyleSheet.create({
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary[6],
  },
  paragraph: {
    marginVertical: 8,
    lineHeight: 20,
  },
  container: {
    flex: 1,
    paddingHorizontal: 2,
    // marginBottom: 50,
    backgroundColor: colors.secondary[13],
    width: '100%',
    height: '100%',
    fontSize: 24,
    // borderRadius: 10,
    // borderTopWidth: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border[1],
    padding: 10,
    fontSize: 24,
    borderRadius: 1,
    // width: '100%',
  },
  searchInput: {
    // borderWidth: 1,
    // borderColor: '#dddddd',
    padding: 8,
    paddingLeft: 44,
    paddingRight: 100,
    fontSize: 24,
    // color: '#8a8a8a',
    borderRadius: 10,
    margin: 5,
    // backgroundColor: '#ffffff',
    width: '100%',
  },
  errorText: {
    color: colors.error[0],
    fontWeight: 'bold',
    // marginBottom: 10,
    // marginTop: 6,
    textAlign: 'center',
  },
  activityIndicator: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 80
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border[0],
    padding: 2,
    borderRadius: 10,
    alignSelf: 'center',
  },
  button2: {
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border[0],
    padding: 2,
    borderRadius: 10,
    alignSelf: 'center',
    color: colors.primary[0],
  },
  submitButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border[2],
    backgroundColor: colors.secondary[14],
    padding: 2,
    borderRadius: 6,
    alignSelf: 'center',
    width: '100%',
    fontSize: 24,
  },
  appBarButton:{
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom: 10,
    // marginRight: 5,
    // borderRightWidth: 2,
    // borderRightColor: '#000000',
    // borderBottomWidth: 1,
    // borderBottomColor: '#000000',
    // borderRadius: 10,
    color: colors.primary[0],
    // backgroundColor: '#999999',
    padding: 5,
    alignSelf: 'center',
  },
  appBarButton2:{
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom: 10,
    marginRight: 5,
    // borderRightWidth: 2,
    // borderRightColor: '#000000',
    // borderBottomWidth: 1,
    // borderBottomColor: '#000000',
    borderRadius: 10,
    color: colors.primary[0],
    // backgroundColor: '#9c1f32',
    padding: 5,
    alignSelf: 'center',
  },
  appBarButton3:{
    justifyContent: 'center',
    alignItems: 'center',
    // marginBottom: 10,
    marginRight: 5,
    // borderRightWidth: 2,
    // borderRightColor: '#000000',
    // borderBottomWidth: 1,
    // borderBottomColor: '#000000',
    borderRadius: 10,
    color: colors.primary[2],
    backgroundColor: colors.secondary[2],
    padding: 5,
    alignSelf: 'center',
  },
  appBarButton4:{
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
    marginHorizontal: 6,
    // marginRight: 5,
    // borderRightWidth: 2,
    // borderRightColor: '#000000',
    // borderBottomWidth: 1,
    // borderBottomColor: '#000000',
    // borderRadius: 10,
    color: colors.primary[0],
    // backgroundColor: '#999999',
    alignSelf: 'center',
  },
  appBottomBar: {
    position: 'relative',
    // position: 'fixed',
    top: 'auto',
    bottom: 0,
    width: '100%',
    // height: 30
  },
  modalToggle: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border[0],
    padding: 10,
    borderRadius: 10,
    alignSelf: 'center',
  },
  modalClose: {
    marginTop: 20,
    marginBottom: 0,
  },
  modalContent: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    // padding: 20,
    // marginBottom: 50,
    backgroundColor: colors.secondary[13],
    // width: '100%',

    // borderRadius: 10,
    // borderTopWidth: 3,
  },
  checkboxContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  checkbox: {
    alignSelf: 'center',
  },
  label: {
    // marginVertical: 8,
    // fontSize: 24,
    marginBottom: 10,
  },
  highlighters:{
    flexDirection: 'row',
    justifyContent:'space-between',
    alignItems:'center',
    margin: 2,
    borderWidth: 0,
    borderRadius: 6,
    backgroundColor: colors.decor[8],
  },
  pbc: {
    backgroundColor: '#616060',
  },
  pfc: {
    backgroundColor: '#ffffff',
  },
  sbc: {
    backgroundColor: '#e26f6f',
  },
  sfc: {
    backgroundColor: '#000000',
  },

  url: {
    color: 'red',
    textDecorationLine: 'underline',
  },

  email: {
    textDecorationLine: 'underline',
  },

  text: {
    color: 'black',
    fontSize: 15,
  },

  phone: {
    color: 'blue',
    textDecorationLine: 'underline',
  },

  name: {
    color: 'red',
  },

  username: {
    color: 'green',
    fontWeight: 'bold'
  },

  magicNumber: {
    fontSize: 42,
    color: 'pink',
  },

  hashTag: {
    fontStyle: 'italic',
  },
});

export const images = {
  ratings: {
    '1': require('../assets/img/rating-1.png'),
    '2': require('../assets/img/rating-2.png'),
    '3': require('../assets/img/rating-3.png'),
    '4': require('../assets/img/rating-4.png'),
    '5': require('../assets/img/rating-5.png'),
  },
  others: {
    'about': require('../assets/img/about.jpg'),
  }
};

// export const images = {
//   ratings: {
//     one: require('../assets/img/rating-1.png'),
//     two: require('../assets/img/rating-2.png'),
//     three: require('../assets/img/rating-3.png'),
//     four: require('../assets/img/rating-4.png'),
//     five: require('../assets/img/rating-5.png'),
//   }
// };