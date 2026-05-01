import { useEffect, useRef, useState } from "react";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useAqi } from "../contexts/AqiContext";

// Register necessary Chart.js components
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const ForecastGraphAQI = ({ location, apiKey }) => {
  const {city,mode} = useAqi();
  const [chartData, setChartData] = useState(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!location?.lat || !location?.lon) return;

    const fetchForecastData = async () => {
      try {
        const forecastApi = `https://api.openweathermap.org/data/2.5/air_pollution/forecast?lat=${location.lat}&lon=${location.lon}&appid=${apiKey}`;

        const res = await fetch(forecastApi);
        const resData = await res.json();

        if (!resData?.list) return;

        // Extract forecast time and AQI
        const forecastData = resData.list.map((item) => ({
          time: new Date(item.dt * 1000).toLocaleString([], {
            hour: "2-digit",
            day: "2-digit",
            month: "short",
          }),
          aqi: item.main.aqi,
        }));

        // Set chart data
        setChartData({
          labels: forecastData.map((d) => d.time),
          datasets: [
            {
              label: "AQI Forecast (Next 5 Days)",
              data: forecastData.map((d) => d.aqi),
              borderColor: mode == 'light' ? "rgb(75, 192, 192)" : "rgb(240, 248, 255)",
              // borderColor: `${mode == 'light' ? rgb(75, 192, 192) : rgb(240, 248, 255)}`,
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              pointRadius: 3,
              tension: 0.4,
            },
          ],
        });
      } catch (error) {
        console.error("Error fetching forecast data:", error);
      }
    };

    fetchForecastData();
  }, [location, apiKey]);

  return (
    <div className={`w-full max-w-5xl mx-auto mt-20 p-4 bg-white/10 backdrop-blur-md rounded-2xl shadow-lg text-slate-${mode == 'light' ? 600 : 50}`}>
      <h2 className={`text-center text-xl font-semibold mb-4 text-slate-${mode == 'light' ? 800 : 50}`}>
        {city ? `AQI Forecast for ${city}` : "AQI Forecast"}
      </h2>

      {chartData ? (
        <Line 
          ref={chartRef}
          data={chartData}
          options={{
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  stepSize: 1,
                  callback: (value) => ["Good", "Fair", "Moderate", "Poor", "Very Poor"][value - 1],
                },
              },
            },
          }}
        />
      ) : (
        <p className="text-center text-gray-300">Loading forecast data...</p>
      )}
    </div>
  );
};

export default ForecastGraphAQI;
