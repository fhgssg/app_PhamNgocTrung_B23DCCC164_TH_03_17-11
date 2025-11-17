import { useState } from "react";
import { View, Text, TextInput, Button, ActivityIndicator, Alert, StyleSheet } from "react-native";

export default function App() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<{ temperature: number; windspeed: number } | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchWeather = async () => {
        if (city.trim() === "") {
            Alert.alert("Lỗi", "Vui lòng nhập tên thành phố.");
            return;
        }

        try {
            setLoading(true);
            setWeather(null);

            // Lấy tọa độ cơ bản từ Open-Meteo Geocoding API
            const geoRes = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
            );
            const geoData = await geoRes.json();

            if (!geoData.results || geoData.results.length === 0) {
                Alert.alert("Lỗi", "Không tìm thấy thành phố.");
                setLoading(false);
                return;
            }

            const { latitude, longitude } = geoData.results[0];

            // Lấy dữ liệu thời tiết hiện tại
            const weatherRes = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
            );
            const weatherData = await weatherRes.json();

            setWeather(weatherData.current_weather);
        } catch (error) {
            Alert.alert("Lỗi", "Không thể lấy dữ liệu thời tiết.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Weather App</Text>

            <TextInput
                placeholder="Nhập tên thành phố..."
                value={city}
                onChangeText={setCity}
                style={styles.input}
            />

            <Button title="Xem thời tiết" onPress={fetchWeather} />

            {loading && <Text style={{ marginTop: 20 }}>Đang tải...</Text>}

            {weather && !loading && (
                <View style={{ marginTop: 20 }}>
                    <Text>Nhiệt độ hiện tại: {weather.temperature}°C</Text>
                    <Text>Tốc độ gió: {weather.windspeed} km/h</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        marginTop: 60,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
        backgroundColor: "white",
    },
});
