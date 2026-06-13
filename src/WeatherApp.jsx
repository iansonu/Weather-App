import SearchBox from './SearchBox.jsx';
import InfoBox from './InfoBox.jsx';
import { useState } from 'react';

export default function WeatherApp(){
    let [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelslike: 21.36,
        humidity: 40,
        temp: 20.05,
        tempMax: 22.05,
        tempMin: 22.05,
        weather: "Haze",
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div style={{textAlign:"center", backgroundColor: "white", padding: "20px", borderRadius: "10px", margin: "20px", boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)"}}>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo}/>
        </div>
    );
}