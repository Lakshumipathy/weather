import { useState } from 'react'
import './App.css'
import searchicon from './assets/search.png';
import clearicon from './assets/clear.png';
import cloudicon from './assets/cloud.png';
import drizzleicon from './assets/drizzle.png';
import rainicon from './assets/rain.png';
import windicon from './assets/wind.png';
import snowicon from './assets/snow.png';
import humidityicon from './assets/humidity.png';

const WeatherDetails =({icon,temp,city,country,lat,log,humidity,wind})=>{
  return(
    <>
    <div className='image'>
      <img src={icon} alt='Image'/>
    </div>
     <div className='temp'>{temp}°C</div>
     <div className='location'>{city}</div>
     <div className='country'>{country}</div>
    <div className='cord'>
      <div>
      <span className='lat'>Latitude</span>
      <span>{lat}</span>
     </div> 
     <div> 
      <span className='log'>Longitude</span>
      <span>{log}</span>
     </div>
    </div>
    <div className='data-container'>
      <div className='element'>
        <img src={humidityicon} alt='humidity'
        className='icon' />
        <div className='data'>
          <div className='humidity-percent'>{humidity}%</div>
          <div className='text'>Humidity</div>
        </div>
      </div>
      <div className='element'>
        <img src={windicon} alt='wind'
        className='icon' />
        <div className='data'>
          <div className='wind-percent'>{wind} km/hr</div>
          <div className='text'>Wind Speed</div>
        </div>
      </div>
    </div>
    </> 
  );
}

function App() {
  // replace with REACT_APP_OPENWEATHER_KEY in production
  const api_key = "6a20ea4c93b3c13e4a01eeb180dd883b";
  const [text,settext]=useState();

  const [icon,seticon]=useState(snowicon);
  const [temp,settemp]=useState(0);
  const [city,setcity]=useState("Chennai");
  const [country,setcountry]=useState("India");
  const [lat,setlat]=useState(0);
  const [log,setlog]=useState(0);
  const [humidity,sethumidity]=useState(0);
  const [wind,setwind]=useState(0);

  const [citynotfound,setcitynotfound]=useState(false);
  const [loading,setloading]=useState(false);

  const search=async()=>{
   setloading(true);
   setcitynotfound(false);

   // backticks + encodeURIComponent, units=metric
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(text)}&appid=${api_key}&units=metric`;

   try{
     const res = await fetch(url);

     if (!res.ok) {
       // handle common errors before parsing JSON
       if (res.status === 404) {
         setcitynotfound(true);
         console.warn('City not found:', text);
       } else if (res.status === 401) {
         console.error('Unauthorized: check API key');
       } else {
         console.error('API error', res.status, res.statusText);
       }
       return;
     }

     const data = await res.json();

     // guard against malformed response
     if (!data || !data.main || !data.coord) {
       console.error('Unexpected API response', data);
       return;
     }

     sethumidity(data.main.humidity ?? 0);
     setwind(data.wind?.speed ?? 0);
     settemp(Math.floor(data.main.temp));
     setcity(data.name ?? text);
     setcountry(data.sys?.country ?? '');
     setlat(data.coord.lat ?? 0);
     setlog(data.coord.lon ?? 0); // use .lon

   } catch(error){
     console.error("An error occured", error);
   } finally{
     setloading(false);  
   }  
  };

  const handlecity=(e) =>{
    settext(e.target.value);
  };
  const handlekeydown=(e) =>{
    if (e.key === "Enter"){
      search();
    }
  };

  return (
    <>
      <div className='container'>
        <div className='input-container'>
          <input type='text'
            className='cityInput'
            placeholder='Search City'
            onChange={handlecity}
            value={text}
            onKeyDown={handlekeydown}
          />
          <div className='search-icon' onClick={search}>
            <img src={searchicon} alt='Search'/>
          </div>
        </div>

        {citynotfound ? (
          <div className="error">City not found</div>
        ) : (
          <WeatherDetails
            icon={icon}
            temp={temp}
            city={city}
            country={country}
            lat={lat}
            log={log}
            humidity={humidity}
            wind={wind}
          />
        )}
      </div>
    </>
  );
}

export default App;
