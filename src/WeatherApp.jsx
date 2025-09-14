import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Eira",
        feelslike: 11.87,
        temp: 13.05,
        tempMin: 13.05,
        tempMax: 13.05,
        humidity: 56,
        weather: "scattered clouds",
        windSpeed: 3.16,
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return (
        <div style={{ textAlign: "center" }}>
            <h2>WeatherPeek ❄️🌧️</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />
        </div>
    );
}