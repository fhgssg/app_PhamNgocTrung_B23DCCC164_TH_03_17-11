import { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function App() {
    const [count, setCount] = useState(0);

    const handlePress = () => {
        setCount(count + 1);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Bạn đã nhấn: {count} lần</Text>

            <Button title="Nhấn tôi" onPress={handlePress} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",  
        alignItems: "center",      
        padding: 20,
    },
    text: {
        fontSize: 20,
        marginBottom: 20,
    },
});
