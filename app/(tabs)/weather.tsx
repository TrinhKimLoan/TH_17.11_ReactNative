import React, { useState } from "react";
import { View, Text, TextInput, Button, ActivityIndicator, StyleSheet } from "react-native";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Vui lòng nhập tên thành phố!");
      return;
    }

    setError("");
    setLoading(true);
    setWeather(null);

    try {
      // Lấy tọa độ bằng API của Open-Meteo
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      ).then(res => res.json());

      if (!geo.results) {
        setError("Không tìm thấy thành phố!");
        setLoading(false);
        return;
      }

      const { latitude, longitude } = geo.results[0];

      // Lấy dữ liệu thời tiết hiện tại
      const data = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      ).then(res => res.json());

      setWeather(data.current_weather);
    } catch (err) {
      setError("Lỗi khi tải dữ liệu!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather App</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên thành phố..."
        value={city}
        onChangeText={setCity}
      />

      <Button title="Xem thời tiết" onPress={fetchWeather} />

      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {weather && (
        <View style={styles.box}>
          <Text>Nhiệt độ: {weather.temperature}°C</Text>
          <Text>Tốc độ gió: {weather.windspeed} km/h</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 24, marginBottom: 20, fontWeight: "bold" },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  error: { marginTop: 10, color: "red" },
  box: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#eee",
    borderRadius: 8,
  },
});
