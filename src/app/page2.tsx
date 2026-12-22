import { Text, View, StyleSheet, TouchableOpacity, TextInput } from "react-native";
// นำเขัา state
import { useState } from "react";

export default function Page2() {

// กำหนดการทำงาน, ประกาศตัว, คำนวน
//     ชื่อสเตท, ใช้เเก้คำสเตท         ค่าเริ่มต้น
const [cm, setCm] = useState('0') // weight = 80 ผิด, setWeight(80) ถูก
const [inch, setInch] = useState(0)

function calculateInch(){
  const Cm = parseFloat(cm)
  
  const result = Cm / 2.54

  setInch(result)
}


  return (
     <View style={styles.container}>
      <Text>คำนวน เซนติเมตรเป็นนิ้ว</Text>

<Text>เมตร {cm} ซม. ÷ นิ้ว 2.54 มม.</Text>

<Text>นิ้ว = {inch} in</Text>

<Text> น้ำหนัก (กก.)</Text>
      <TextInput 
      style={styles.input}
      placeholder="กรุณากรอกน้ำหนัก"
      placeholderTextColor="gray"
      value={cm}
      onChangeText={setCm}
      />

  <TouchableOpacity onPress={calculateInch}>
    <Text> คำนวน </Text>
  </TouchableOpacity>


      </View>
  ); 
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  input:{
    backgroundColor:"balck",
    padding: 10,
    borderWidth: 1,
    width: "70%",
    borderRadius: 20
  }
});
