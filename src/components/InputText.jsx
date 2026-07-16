import React from 'react'
import {Text, TextInput, View, StyleSheet} from "react-native"

const InputText = ({label, plceholder, value, onChangeText}) => {
  return (
    <View>
        <Text>{label}</Text>
        <TextInput 
            placeholder={plceholder}
            value={value}
            onChangeText={onChangeText}
        />
    </View>
  )
}

export default InputText
