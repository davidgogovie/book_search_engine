import React, { useState, useContext } from 'react';
import { View, Text } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';


export default function TestContext() {
    const context = useContext(ThemeContext);
    console.log(context);
    
    return(
        <View>
            <Text>test</Text>
        </View>
    );
}