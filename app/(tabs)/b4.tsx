import { useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, Alert, StyleSheet } from "react-native";

export default function App() {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState<string[]>([]);

    const handleAddTask = () => {
        if (task.trim() === "") {
            Alert.alert("Lỗi", "Ô nhập trống. Vui lòng nhập công việc.");
            return;
        }
        setTodos([...todos, task]);
        setTask("");
    };

    const handleRemoveTask = (index: number) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
    };

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Nhập công việc..."
                value={task}
                onChangeText={setTask}
                style={styles.input}
            />
            <Button title="Thêm việc" onPress={handleAddTask} />

            <FlatList
                data={todos}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <TouchableOpacity onPress={() => handleRemoveTask(index)}>
                        <Text style={styles.todoItem}>{item}</Text>
                    </TouchableOpacity>
                )}
                style={{ marginTop: 20, width: "100%" }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginTop: 60,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
        backgroundColor: "white",
    },
    todoItem: {
        padding: 12,
        borderBottomWidth: 1,
        borderColor: "#eee",
        fontSize: 16,
    },
});
