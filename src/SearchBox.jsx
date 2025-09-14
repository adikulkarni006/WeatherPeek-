import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"; 
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
    let  [city, setCity] = useState("");
    let  [error, setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "b0f36c768c8e1ed615d5754f4badca39";

    let getWeatherInfo = async () => {
        try {
        let response = await fetch(
            `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );
        let jsonResponse = await response.json();

        if (jsonResponse.cod !== 200) {
                throw new Error(jsonResponse.message);
            }

        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
            windSpeed: jsonResponse.wind.speed,
        };
        console.log(result);
        return result;
        }  catch (err) {
            throw err;
        }
    };

    let handleChange = (evt) => {
        setCity(evt.target.value);
    };

    let handleSubmit = async (evt) => {
        evt.preventDefault();
        try {
        setError(false);
        console.log(city);

        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        
        setCity("");
    } catch (err) {
        setError(true);
    }
    };

    return (
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
                <TextField
                id="city"
                label="City Name"
                variant="standard"
                required value={city}
                onChange={handleChange}
                />
                <br></br>
                <br></br>
                <Button variant="contained" type='submit'>Search</Button>
                {error && <p style={{ color: "#950002" }}>No such place exists!</p>}
            </form>
        </div>
    );
}