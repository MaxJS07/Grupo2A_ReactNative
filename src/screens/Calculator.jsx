import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  ToastAndroid,
  Text,
  TouchableOpacity,
  Button,
  View,
} from "react-native";
import InputText from "../components/InputText";
import { RadioButton, Divider } from "react-native-paper";
import ResultCard from "../components/resultCard";

const Calculator = () => {
  const showToast = (message) => {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  };

  const [checked, setChecked] = useState();

  const { watch, control, setValue } = useForm({
    defaultValues: {
      operationType: "",
      num1: null,
      num2: null,
      result: "",
    },
  });

  const onOperation = () => {
    let data = watch();

    if (!data.num1 || !data.num2) {
      showToast("Debe ingresar los dos números.");
      return;
    }

    let op = checked;

    if (!op) {
      showToast("Seleccione una operación");
      return;
    }
    const num1 = Number(data.num1);
    const num2 = Number(data.num2);
    let result = null;

    if (op === "sumar") {
      result = num1 + num2;
    } else if (op === "restar") {
      result = num1 - num2;
    } else if (op === "multiplicar") {
      result = num1 * num2;
    } else if (op === "dividir") {
      result = num1 / num2;
    }

    setValue("result", String(result));
  };

  const getHookData = () => {
    return watch();
  };

  return (
    <View style={{paddingTop: 30}}>
      <Controller
        control={control}
        name="num1"
        render={({ field: { onChange, onBlur, value } }) => (
          <InputText
            label="Primer número"
            placeholder="ingrese pimer número"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
          />
        )}
      />
      <Controller
        control={control}
        name="num2"
        render={({ field: { onChange, onBlur, value } }) => (
          <InputText
            label="Segundo número"
            placeholder="ingrese segundo número"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
          />
        )}
      />

      <RadioButton.Group
        onValueChange={(value) => setChecked(value)}
        value={checked}
      >
        <RadioButton.Item label="sumar" value="sumar" />
        <RadioButton.Item label="restar" value="restar" />
        <RadioButton.Item label="multiplicar" value="multiplicar" />
        <RadioButton.Item label="dividir" value="dividir" />
      </RadioButton.Group>

      <Divider style={{ marginVertical: 16 }} />

      <Button title="Calcular" onPress={() => onOperation()} />

      <Divider style={{ marginVertical: 16 }} />

      <ResultCard result={getHookData().result} />
    </View>
  );
};

export default Calculator;
