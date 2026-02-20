import React, { useState } from 'react';
import { Text, Pressable } from 'react-native';
import * as Clipboard from 'expo-clipboard';

import { styles } from './BatButtonStyles';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../services/passwordService';


export function BatButton() {
    const [pass, setPass] = useState('')
    
    function handleGenerateButton() {
        let generateToken = generatePass()
        setPass(generateToken)
    }
    
    function handleCopyButton(){
        Clipboard.setStringAsync(pass)
    }

    return (
    <>
        {/* <Button
            onPress={()=>{console.log('Olá')}}
            title="CLICK AQUI"
            accessibilityLabel='click em mim'
            color="#831584"
        /> */}

        {/* Segunda opção de ter um botão */}
        <BatTextInput pass={pass}/>

        <Pressable
            onPress={handleGenerateButton}
            style={styles.button}
        >
            <Text style={styles.text}>GENERATE</Text>    
        </Pressable>

        <Pressable
            onPress={handleCopyButton}
            style={styles.button}
        >
            <Text style={styles.text}>⚡COPY</Text>    
        </Pressable>

    </>
  );
}