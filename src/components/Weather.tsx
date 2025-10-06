import React, { useState } from "react";
import axios from "axios";

const Weather: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const fetchWeather = async () => {
    try {
      const res = await axios.get(`https://wttr.in/${city}?format=j1`);
      setWeather(res.data);
    } catch (error) {
      console.error(error);
      alert("Không lấy được dữ liệu thời tiết");
    }
  };

  return (
    <div>
      <h2>Ứng dụng Thời tiết</h2>
      <input
        type="text"
        placeholder="Nhập tên thành phố..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Xem</button>

      {weather && (
        <div>
          <h3>{city}</h3>
          <p>Nhiệt độ hiện tại: {weather.current_condition[0].temp_C}°C</p>
          <p>Thời tiết: {weather.current_condition[0].weatherDesc[0].value}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
