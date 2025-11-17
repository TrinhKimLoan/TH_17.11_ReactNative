import React, { useState} from "react";
import { Button, Text, View, StyleSheet} from 'react-native';

export default function Counter(){
    const [count, setCount] = useState(0)
    const handlePress = () => {
        setCount(prev => prev+1)
    }
    return(
        <View style={styles.container}>
            <Text>Bạn đã nhấn {count} lần</Text>
            <Button title="Click me" onPress={handlePress}></Button>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    }
})