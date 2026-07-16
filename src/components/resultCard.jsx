import React from 'react'
import { View, Text } from "react-native"

const ResultCard = ({result}) => {
  return (
    <View 
        style={{
            display: "flex", 
            justifyContent: "center",
            alignItems: "center"
        }}
    >
        <Text style={{fontFamily: "Century Gothic", fontSize: 17}}>
            La respuesta es:
        </Text>
        <Text style={{fontWeight: "bold", fontFamily: "Century Gothic", fontSize: 35}}>
            {result}    
        </Text>
    </View>
  )
}

export default ResultCard
