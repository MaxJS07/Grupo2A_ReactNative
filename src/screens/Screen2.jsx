import React from "react";
import { View, Text,Button } from "react-native";



const Screen2 = ({navigation}) => {
  return (
    <View>
      <Text>Pantalla 2</Text>
      <Button title="Ir a info screen" onPress={() => navigation.goBack()} />
    </View>
  );
};

export default Screen2;
