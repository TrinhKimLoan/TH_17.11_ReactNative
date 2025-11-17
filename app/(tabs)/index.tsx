import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, TextInput, Text } from "react-native";
import {useState} from 'react';

export default function HomeScreen(){
  const [text, setText] = useState('');
  return (
    <SafeAreaView>
      <View>
        <TextInput style={styles.input}
        placeholder="Nhập nội dung"
        value={text}
        onChangeText={setText}
        multiline
        />
        <View>
          <Text>Nội dung đang gõ:</Text>
          <Text>{text.trim().length>0 ? text : "Chưa có nội dung"}</Text>
        </View>
      </View>
    </SafeAreaView>
  )
}
const styles = StyleSheet.create({
  input: {
    borderColor: '#353131',
    borderWidth:1,
  }
})