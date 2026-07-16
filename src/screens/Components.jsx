import React from "react";
import { ScrollView, Button, Text, Pressable, Switch } from "react-native";
import { Divider } from "react-native-paper";

const Components = () => {
  return (
    <ScrollView>
      <Text style={{ fontSize: 20 }}>
        Para esta página se está ocupando el componente nativo "ScrollView"
      </Text>

      <Divider style={{ marginVertical: 14 }}></Divider>

      <Pressable style={{backgroundColor: "lightblue", padding: 10}}>
        <Text>Este es un "Pressable"</Text>
      </Pressable>

      <Divider style={{ marginVertical: 14 }}></Divider>
    </ScrollView>
  );
};

export default Components;
