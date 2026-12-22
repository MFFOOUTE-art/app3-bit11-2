import { Text, View, StyleSheet } from "react-native";
// นำเขัา state
import { useState } from "react";

export default function Page2() {

// กำหนดการทำงาน, ประกาศตัว, คำนวน
//     ชื่อสเตท, ใช้เเก้คำสเตท         ค่าเริ่มต้น
const [cm, setWeight] = useState('0') // weight = 80 ผิด, setWeight(80) ถูก
const [bmi, setBmi] = useState(0)





  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  ); 
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
