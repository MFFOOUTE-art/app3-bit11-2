import { Text, View, StyleSheet, TextInput, TouchableOpacity } from "react-native";
// นำเขัา state
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Index() {

const router = useRouter()

  // BMI = น้ำหนัก / (สูง * สูง)
  // output = input1 / (input2 * input2)

// กำหนดการทำงาน, ประกาศตัว, คำนวน
//     ชื่อสเตท, ใช้เเก้คำสเตท         ค่าเริ่มต้น
const [weight, setWeight] = useState('0') // weight = 80 ผิด, setWeight(80) ถูก
const [height, setHeight] = useState('0')
const [bmi, setBmi] = useState(0)

function calculateBMI(){
  const w = parseFloat(weight)
  const h = parseFloat(height)

  const result = w / (h * h)

  setBmi(result)
}


  // สร้างหน้าจอ
  return (
    <View style={styles.container}>
      <Text>คำนวน BMI</Text>

<Text>น้ำหนัก {weight} กก. ความสูง {height} ม.</Text>

<Text>BMI = {bmi}</Text>

<Text> น้ำหนัก (กก.)</Text>
      <TextInput 
      style={styles.input}
      placeholder="กรุณากรอกน้ำหนัก"
      placeholderTextColor="gray"
      value={weight}
      onChangeText={setWeight}
      />

<Text>ความสูง (ม.)</Text>
      <TextInput 
      style={styles.input}
      placeholder="กรุณากรอกความสูง"
      placeholderTextColor="gray"
      value={height}
      onChangeText={setHeight}
      />

  <TouchableOpacity onPress={calculateBMI}>
    <Text> คำนวน </Text>
  </TouchableOpacity>

<TouchableOpacity onPress={()=>router.push('/page2')}>
  <Text> ไปหน้าถัดไป </Text>
</TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10
  },
  input:{
    backgroundColor:"balck",
    padding: 10,
    borderWidth: 1,
    width: "70%",
    borderRadius: 20
  }
});
