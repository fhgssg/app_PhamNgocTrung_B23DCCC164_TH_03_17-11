import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function App() {
  const [text, setText] = useState("");
  const [showText, setShowText] = useState(false);

  const handleShowText = () => {
    setShowText(true);
  };
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <TextInput
        placeholder="Nhập nội dung..."
        value={text}
        onChangeText={(value) => {
          setText(value);
          setShowText(false);
        }}
        style={{
          width: "80%",
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 8,
          marginBottom: 10,
          backgroundColor: "white",
        }}
      />

      <Button title="Hiện nội dung" onPress={handleShowText} />

      {showText && (
        <Text style={{ fontSize: 18, marginTop: 20 }}>
          {text.trim() === "" ? "Chưa có nội dung" : text}
        </Text>
      )}
    </View>
  );


}
