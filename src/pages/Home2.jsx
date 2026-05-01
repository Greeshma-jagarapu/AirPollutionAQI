// import { useState, useEffect } from "react";
// import HeroCarousel from "../components/HeroCarousel"
// import AQIcard from "../components/AQIcard";
// import { fetchAQI } from "../utils/getAQI";
// import Pollutants from "../components/Pollutants";
// import ForecastGraphAQI from "../components/ForecastGraphAQI";
// import { useNavigate } from "react-router";
// import { useAqi } from "../contexts/AqiContext";

// export const Home2 = () => {
//     const [location, setLocation] = useState(null);
//     const [aqiData, setAqiData] = useState(null);
//   const [error, setError] = useState(null);
//   const [userCity, setUserCity] = useState(null);
//   const [searchText, setSearchText] = useState('');
//   // const [aqiLevel, setAqiLevel] = useState(0);
//   const {aqiLevel, city} = useAqi();
  
//   const navigate = useNavigate();

//   const apiKey = 'b9daee41188ed7b24606617fd2e8e709';
 
//     const fetchLiveAQI = async () => {
//       try {
//         // Get user location
//         console.log('trying to get your location...')
//         const pos = await new Promise((resolve, reject) => {
//           navigator.geolocation.getCurrentPosition(resolve, reject);
//         });

//         const lat = pos.coords.latitude;
//         const lon = pos.coords.longitude;
//         setLocation({ lat, lon });

//         // Fetch AQI data
//         // const response = await fetch(
//         //   `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`
//         // );

//         const response = await fetchAQI(lat,lon,apiKey);
//         // if (!response.ok) throw new Error("Failed to fetch AQI data");

//         console.log(response);
//         // const data = await response.json();
//         setAqiData(response);
//         // setAqiLevel(response.list[0].main.aqi)
//         console.log(response);
//         const geoResponse = await fetch(
//             `http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`
//           );
//           const geoData = await geoResponse.json();
//           const { name } = geoData[0]; 
//           setUserCity(name);
//           console.log(name);          
//       } catch (err) {
//         setError(err.message);
//       }
//     };

//     // fetchLiveAQI();

//     const fetchAQIHandle = async () => {
//         const geoCodingApi = `http://api.openweathermap.org/geo/1.0/direct?q=${searchText=="" ? 'India' : searchText}&limit=1&appid=${apiKey}`;
//         console.log("Hey I am working")
//         const geoLocation = await fetch(geoCodingApi);
//         const geoData = await geoLocation.json();
//         if(geoData.length === 0){
//             alert('location not found');
//             throw new Error("Location not found. Please check the city name.");
//         }
//         // console.log(geoData);
//         // console.log(geoData[0].lat,geoData[0].lon);
//         const lat = geoData[0].lat;
//         const lon = geoData[0].lon;
//         setLocation({ lat, lon });
//         // console.log(location.lat,',',location.lon);
//         const response = await fetchAQI(lat,lon,apiKey);
//         // if (!response.ok) throw new Error("Failed to fetch AQI data");
//         console.log(response);
//         setAqiData(response);
//         setUserCity(searchText == '' ? 'India' : searchText);
//         // setSearchText('');
//     }
  
//     const onSearchChange = (e) => {
//         setSearchText(e.target.value);
//     }

//     const onSearchClick = async () => {
//         searchText.trim()?.length > 0 ? fetchAQIHandle() : alert('Please enter proper city');
//         setSearchText('');
//     }

//     useEffect(() => {
//         fetchAQIHandle();
//     },[])

//     return (
//         <div className='pt-14 bg-slate-100'>
//             <HeroCarousel />
//             <div className='px-5 h-screen'>
//             <div className='flex justify-center my-5 gap-2'>
//                 <div className='bg-slate-100 border border-blue-200 text-sm w-5/12 rounded-md flex items-center'>
//                   <input value={searchText} onChange={onSearchChange} type='text' placeholder='Search any Location' className='py-2 px-2 flex-1 bg-transparent outline-none' />
//                   <i onClick={onSearchClick} className="fa-solid fa-magnifying-glass pr-6"></i>
//                 </div>
//                 <button onClick={fetchLiveAQI} className='border border-blue-300 px-2 rounded-sm text-sm bg-slate-200 hover:bg-slate-300'>Use My Location <i className="fa-solid fa-location-crosshairs text-blue-600"></i></button>
//             </div>
            
//     {
//         aqiData && <AQIcard aqiData={aqiData} city={userCity} />
//     }
//     {
//         aqiData && <Pollutants pollutants={aqiData.list[0].components}/>
//     }
//     {
//         aqiData && <ForecastGraphAQI city={userCity == null ? 'India' : userCity} location={location} apiKey={apiKey}/>
//     }
//     <div className='flex items-center w-full max-w-5xl mx-auto my-6'>
//         <div>
//             <h3 className='text-2xl text-amber-600'>Protect Your Health Through These Tips</h3>
//             <p className='my-3'>Breathing clean air is vital for a healthy life. Learn how simple steps can protect you and your loved ones from harmful air pollution.</p>
//             <button className='text-sm bg-green-600 text-slate-50 p-2 rounded'>Show Health Tips</button>
//             </div>
//         <img src='src/assets/right_kid.png' className='w-80' />
//     </div>
//     <div className='flex items-center w-full max-w-5xl mx-auto'>
//     <div className='flex flex-col items-center w-1/2'>
//       <img src='src/assets/cartoon_cloud.png' className='w-56' />
//       <img src='src/assets/boy-rain2-unscreen.gif' className='w-80' />
//     </div>
//     <div className='w-1/2 p-5 text-center'>
//         <h3 className='text-2xl'>Weather data</h3>
//         <p className='font-medium text-amber-500 my-3'>Stay updated with today's weather</p>
//         <p>Know weather for this location so that you can plan your activities without facing any trouble.</p>
//         <button className='bg-cyan-500 text-sm px-2 py-2 my-4 rounded-sm shadow-[0_0_15px_cyan,0_0_30px_cyan]'>Know weather</button>
//     </div>
//     </div>
    
//         </div>
//         </div>
//     )
// }






import { useState, useEffect } from "react";
import HeroCarousel from "../components/HeroCarousel"
import AQIcard from "../components/AQIcard";
import { fetchAQI } from "../utils/getAQI";
import Pollutants from "../components/Pollutants";
import ForecastGraphAQI from "../components/ForecastGraphAQI";
import { useNavigate } from "react-router";
import { useAqi } from "../contexts/AqiContext";
import WeatherCard from '../components/WeatherCard';
import HealthTipsCard from "../components/HealthTipCard";


export const Home2 = () => {
    const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [isWeatherOpen,setIsWeatherOpen] = useState(false);
  const [areTipsOpen,setAreTipsOpen] = useState(false);
  // const [aqiLevel, setAqiLevel] = useState(0);
  const {aqiData, setAqiData, city, setCity, mode} = useAqi();
  
  const navigate = useNavigate();

  const apiKey = 'b9daee41188ed7b24606617fd2e8e709';
 
    const fetchLiveAQI = async () => {
      try {
        // Get user location
        console.log('trying to get your location...')
        const pos = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });

        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setLocation({ lat, lon });

        // Fetch AQI data
        // const response = await fetch(
        //   `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`
        // );

        const response = await fetchAQI(lat,lon,apiKey);
        // if (!response.ok) throw new Error("Failed to fetch AQI data");

        console.log(response);
        // const data = await response.json();
        setAqiData(response);
        // setAqiLevel(response.list[0].main.aqi)
        console.log(response);
        const geoResponse = await fetch(
            `http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`
          );
          const geoData = await geoResponse.json();
          const { name } = geoData[0]; 
          setCity(name);
          console.log(name);          
      } catch (err) {
        setError(err.message);
      }
    };

    // fetchLiveAQI();

    const fetchAQIHandle = async () => {
        // console.log(city,'in fetch()');
        const geoCodingApi = `http://api.openweathermap.org/geo/1.0/direct?q=${searchText=="" ? 'India' : searchText}&limit=1&appid=${apiKey}`;
        console.log("Hey I am working")
        const geoLocation = await fetch(geoCodingApi);
        const geoData = await geoLocation.json();
        if(geoData.length === 0){
            alert('location not found');
            throw new Error("Location not found. Please check the city name.");
        }
        // console.log(geoData);
        // console.log(geoData[0].lat,geoData[0].lon);
        const lat = geoData[0].lat;
        const lon = geoData[0].lon;
        setLocation({ lat, lon });
        // console.log(location.lat,',',location.lon);
        const response = await fetchAQI(lat,lon,apiKey);
        // if (!response.ok) throw new Error("Failed to fetch AQI data");
        console.log(response);
        setAqiData(response);
        console.log(response)
        setCity(searchText == '' ? 'India' : searchText);
        // setSearchText('');
    }
  
    const onSearchChange = (e) => {
        setSearchText(e.target.value);
    }

    const onSearchClick = async () => {
        searchText.trim()?.length > 0 ? fetchAQIHandle() : alert('Please enter proper city');
        setSearchText('');
    }

    useEffect(() => {
        fetchAQIHandle();
    },[])

    return (
        <div className={`pt-14 ${mode == 'light' ? 'bg-slate-100' : 'bg-slate-800'}`}>
            <HeroCarousel />
            <div className='px-5'>
            <div className='flex justify-center my-5 gap-2'>
                <div className='bg-slate-100 border border-blue-200 text-sm w-5/12 rounded-md flex items-center'>
                  <input value={searchText} onChange={onSearchChange} type='text' placeholder='Search any Location' className='py-2 px-2 flex-1 bg-transparent outline-none' />
                  <i onClick={onSearchClick} className="fa-solid fa-magnifying-glass pr-6"></i>
                </div>
                <button onClick={fetchLiveAQI} className='border border-blue-300 px-2 rounded-sm text-sm bg-slate-200 hover:bg-slate-300'>Use My Location <i className="fa-solid fa-location-crosshairs text-blue-600"></i></button>
            </div>
            
    {
        aqiData && <AQIcard />
    }
    {
        aqiData && <Pollutants />
    }
    {
        aqiData && <ForecastGraphAQI location={location} apiKey={apiKey}/>
    }
    <div className='flex items-center w-full max-w-5xl mx-auto my-6 relative'>
        <div>
            <h3 className='text-2xl text-amber-600'>Protect Your Health Through These Tips</h3>
            <p className={`my-3 ${mode == 'light' ? 'text-slate-900' : 'text-slate-50'}`}>Breathing clean air is vital for a healthy life. Learn how simple steps can protect you and your loved ones from harmful air pollution.</p>
            <button className='text-sm bg-green-600 text-slate-50 p-2 rounded' onClick={() => setAreTipsOpen(!areTipsOpen)}>Show Health Tips</button>
            </div>
        <img src='src/assets/right_kid.png' className='w-80' />
        {
            aqiData && areTipsOpen && <HealthTipsCard setAreTipsOpen={setAreTipsOpen} />
        }
    </div>
    
    <div className='flex items-center w-full max-w-5xl mx-auto relative'>
    <div className='flex flex-col items-center w-1/2'>
      <img src='src/assets/cartoon_cloud.png' className='w-56' />
      <img src='src/assets/boy-rain2-unscreen.gif' className='w-80' />
    </div>
    <div className='w-1/2 p-5 text-center'>
        <h3 className={`text-2xl ${mode == 'light' ? 'text-slate-900' : 'text-slate-50'}`}>Weather data</h3>
        <p className='font-medium text-amber-500 my-3'>Stay updated with today's weather</p>
        <p className={`my-3 ${mode == 'light' ? 'text-slate-900' : 'text-slate-50'}`}>Know weather for this location so that you can plan your activities without facing any trouble.</p>
        <button className='bg-cyan-500 text-sm px-2 py-2 my-4 rounded-sm shadow-[0_0_15px_cyan,0_0_30px_cyan]' onClick={() => setIsWeatherOpen(!isWeatherOpen)}>Know weather</button>
    </div>
    {
    isWeatherOpen && <WeatherCard setIsWeatherOpen={setIsWeatherOpen} />
    }
    </div>
        </div>
        </div>
    )
}