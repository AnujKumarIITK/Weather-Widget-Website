import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import { useState } from "react";

export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi", feelslike: 24.84, temp: 25.05, tempMin: 24.84, tempMax: 25.05, humidity: 47, weather: "haze",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h1>Weather App</h1>
            <h2>Search Your City Weather</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}

