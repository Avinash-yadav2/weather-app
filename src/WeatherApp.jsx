import React, { useState } from 'react'
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
function WeatherApp() {
const[WeatherInfo,setWeatherInfo] = useState({
    city:"Lucknow",
      feelsLike: 37.01,
      humidity: 49,
     temp: 33.5,    
    tempMax: 33.5,
   tempMin: 33.5,
   weather: "broken clouds"
})

let updateInfo=(newInfo)=>{
    setWeatherInfo(newInfo);
}

  return (
    <div>
      <h2>Weather-App</h2>
      <SearchBox updateInfo={updateInfo}/>
     <InfoBox  info={WeatherInfo}/>
    </div>
  )
}

export default WeatherApp
