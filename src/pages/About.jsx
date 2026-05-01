import { useAqi } from "../contexts/AqiContext";

const About = () => {
    const {mode} = useAqi();
    return (
        <div className={`p-20 ${mode == 'light' ? 'text-slate-900' : 'text-slate-50'} ${mode == 'light' ? 'bg-slate-50' : 'bg-slate-800'} text-[15.5px]`}>
            <div>
            <h2 className='text-2xl text-green-600 font-medium'>About AirCare - Your Air Quality Companion</h2>
            <p className='my-3'>Welcome to AirCare, a platform built to help you stay informed about the air you breathe.
            Our goal is to make understanding air quality simple, accurate, and visually engaging.</p>
            <p>Every day, millions of people are exposed to air pollution without realizing its impact on health and well-being. AirGuard empowers you to make informed decisions by providing real-time Air Quality Index (AQI) updates for cities around the world — including AQI levels, pollution trends, and health protection tips.</p>
            </div>
            <div className='my-5'>
            <h3 className='text-teal-500 font-medium text-xl'>What We Offer</h3>
            <ul className='my-2 leading-8'>
                <li><span>Live AQI Updates:</span> Get instant air quality data for your current location or any city you search for.</li>
                <li><span>Forecast Insights:</span> Stay prepared with upcoming air quality forecasts to plan your outdoor activities wisely.</li>
                <li><span>Health Tips:</span> Receive personalized safety tips based on the AQI level to protect yourself and your loved ones.</li>
                <li><span>Visual Graphs:</span> Understand AQI trends easily through dynamic and interactive charts.</li>
            </ul>
            </div>
            <div>
                <h3 className='text-teal-500 font-medium text-xl'>Our Mission</h3>
                <p className='my-2'>To raise awareness about air pollution and its effects by providing easy access to reliable, real-time air quality information.<br/>
                We believe knowledge is the first step toward change, and AirGuard aims to inspire cleaner, healthier choices for a sustainable future.</p>
            </div>
            <div className='my-5'>
               <div className='text-teal-500 font-medium text-xl'>Our Vision</div>
               <p>A world where every individual has the awareness and tools to protect themselves from air pollution and contribute to a cleaner planet.</p>
            </div>
            <div>
                <h3 className='text-teal-500 font-medium text-xl'>Why It Matters</h3>
                <p className='my-2 text-amber-600 font-medium'>Clean air is not a privilege — it's a basic human right.</p>
                <p>By understanding your surroundings and taking small steps, you can reduce your exposure to harmful pollutants and encourage others to care for the environment.</p>
            </div>
        </div>
    )
}

export default About;