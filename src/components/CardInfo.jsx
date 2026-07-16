import { View, Text } from "react-native";
import React from 'react'


export const CardInfo = ({name, age}) => {

  return (
    <>
        <View>
            <Text>Información de la tarjeta</Text>
            <Text>Nombre: {name}</Text>
            <Text>Edad: {age}</Text>
        </View>
    </>
  )
}
