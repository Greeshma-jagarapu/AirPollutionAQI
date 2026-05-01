import { useState, useEffect } from "react";
import HeroCarousel from "../components/HeroCarousel"
import AQIcard from "../components/AQIcard";

export const Home = () => {
    const [location, setLocation] = useState(null);
    const [aqiData, setAqiData] = useState(null);
  const [error, setError] = useState(null);
  const [userCity, setUserCity] = useState(null);

  const apiKey = 'b9daee41188ed7b24606617fd2e8e709';

  const fetchAQI = async () => {
    const airPollutionApi = `http://api.openweathermap.org/data/2.5/air_pollution?lat=${location.lat}&lon=${location.lon}&appid=${apiKey}`;
    const pollutionRes = await fetch(airPollutionApi);
    const pollutionData = await pollutionRes.json();
    console.log(pollutionData);
  }


  useEffect(() => {
    const fetchLiveAQI = async () => {
      try {
        // Get user location
        const pos = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });

        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setLocation({ lat, lon });

        // Fetch AQI data
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`
        );

        if (!response.ok) throw new Error("Failed to fetch AQI data");

        const data = await response.json();
        setAqiData(data);
        console.log(data);
        const geoResponse = await fetch(
            `http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`
          );
          const geoData = await geoResponse.json();
          const { name } = geoData[0]; 
          setUserCity(name);
          console.log(name);          
      } catch (err) {
        setError(err.message);
      }
    };

    fetchLiveAQI();
  }, []);

    return (
        <div>
            <HeroCarousel />
            <div className='flex justify-center my-5'>
                <div className='bg-slate-100 border border-blue-200 text-sm w-5/12 rounded-md flex items-center'>
                  <input type='text' placeholder='Search any Location' className='py-2 px-2 flex-1 bg-transparent outline-none' />
                  <i className="fa-solid fa-magnifying-glass pr-6"></i>
                </div>
            </div>
            {/* <div className="p-4">
      {location ? (
        <p>
          🌍 Your Location → Latitude: {location.lat}, Longitude: {location.lon}
        </p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <p>Detecting location...</p>
      )}
    </div> */}
    {
        aqiData && <AQIcard aqiData={aqiData} city={userCity} />
    }
        </div>
    )
}