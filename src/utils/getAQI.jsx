export const fetchAQI = async (lat,lon,apiKey) => {
    const airPollutionApi = `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
    const pollutionRes = await fetch(airPollutionApi);
    const pollutionData = await pollutionRes.json();
    // console.log(pollutionData);
    return pollutionData;
}

