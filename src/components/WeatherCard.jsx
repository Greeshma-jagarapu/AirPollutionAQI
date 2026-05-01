import { useAqi } from "../contexts/AqiContext";
import { useEffect, useState } from "react"

const WeatherCard = ({setIsWeatherOpen}) => {
    const {city, mode} = useAqi();
    console.log(city)
    // let weatherImg;
    // let temp = '';
    const [wind,setWind] = useState(0);
    const [humidity,setHumidity] = useState(0);
    const [temp,setTemp] = useState(0);
    // let label = '';
    const apiKey = 'b9daee41188ed7b24606617fd2e8e709';
    // const APIurl = "";
    const getWeatherData = async () => {
      //  const weatherApi = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      const weatherApi = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;
       const res = await fetch(weatherApi);
       const data = await res.json();
       console.log(data);
       setTemp(data.main.temp);
       setHumidity(data.main.humidity);
       setWind(data.wind.speed);
       console.log(city,temp,wind,humidity)
      //  label = data.weather[0].main
    //    if(data.weather[0].main == 'Clouds'){
    //     weatherImg = "weather_images/clouds2.png";
    // }else if(data.weather[0].main == 'Rain'){
    //   weatherImg = "weather_images/rain.png";
    // }else if(data.weather[0].main == 'Clear'){
    //   weatherImg = "weather_images/clearSun.png";
    // }else if(data.weather[0].main == 'Drizzle'){
    //   weatherImg = "weather_images/drizzle.png";
    // }else if(data.weather[0].main == 'Mist'){
    //   weatherImg = "weather_images/mist.png";
    // }else if(data.weather[0].main == 'Snow'){
    //   weatherImg = "weather_images/snow.png";
    // }
    }
    useEffect(() => {
       getWeatherData();
    },[city]);
  return (
    <div className='w-12/12 h-screen mx-auto flex items-center justify-center fixed right-5 left-5 top-5 bottom-20 z-10 bg-gray-950 bg-opacity-85'>
    {/* <div>
      <div>
        <h3>{city}</h3>
        <img src={weatherImg} />
      </div>
      <div>
        <p>{temp}</p>
        <p>{label}</p>
      </div>
      <div>
        <p>{humidity}</p>
        <p>{wind}</p>
      </div>
    </div> */}
    <div onClick={() => setIsWeatherOpen(false)} className={`h-8 w-8 rounded-full flex justify-center items-center bg-slate-${mode == 'light' ? 950 : 100} text-slate-${mode == 'light' ? 50 : 800} absolute -top-3 -right-3 z-20 cursor-pointer`}>X</div>
    <div className='w-96 h-60 p-5 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-50 rounded-md'>
      <h3 className='text-2xl'>{city}</h3>
      <p className='text-center h-20 w-20 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-amber-400 shadow-[0_0_5px_yellow] my-6'>{temp}°C</p>
      <div className='flex justify-between'>
        <div className='flex items-center'>
          <img src='src/assets/humidity.png' className='w-16' />
          <p>{humidity}%<br/>Humidity</p>
        </div>
        <div className='flex items-center'>
          <img src='src/assets/wind.png' className='w-16' />
          <p>{wind} Km/h <br/>Wind Speed</p>
        </div>
      </div>
    </div>
    </div>
  )
}

export default WeatherCard;