import React, {useState} from "react";
import { View, Text, TouchableOpacity, Button } from "react-native";
import { CardInfo } from "../components/CardInfo";
import InputText from "../components/InputText";

const InfoScreen = ({navigation}) => {
    
    const [name, setName] = useState("");
    const [age, setAge] = useState("")
    const [showInfo, setShowInfo] = useState(false)

   return (
    <>
      <Text>Información del estudiante</Text>
      <InputText
        label="nombre"
        plceholder="ingrese su nombre"
        value={name}
        onChangeText={setName}
      />
      <Text>Información del estudiante</Text>
      <InputText
        label="age"
        plceholder="ingrese su edad"
        value={age}
        onChangeText={setAge}
      />

      <TouchableOpacity onPress={() => setShowInfo(!showInfo)}>
        <Text>Mostrar información</Text>
      </TouchableOpacity>
      {showInfo && (
        <CardInfo name={name} age={age} />
      )}
        <Button title="Ir a screen 2" onPress={() => navigation.navigate("Screen 2")} />

      <Button title="Ir a calculadora" onPress={() => navigation.navigate("Calculadora")} />
        <Button title="Ver componentes" onPress={() => navigation.navigate("Componentes nativos")} />
    </>
  );
};

export default InfoScreen;