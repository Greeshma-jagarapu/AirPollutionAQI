import { useState } from "react";
import { useAqi } from "../contexts/AqiContext";

const AQIcard = () => {
   const {aqiData, city} = useAqi();
   const level = aqiData.list[0].main.aqi;
   console.log(level);
   //  const [levelTag, setLevelTag] = useState('');
   //  const [bgColor, setBgColor] = useState('');
   //  const [boyImg, setBoyImg] = useState('');
   let label = '';
   let bgColor = '';
   let boyImg = ''

   //  if(level == 1){
   //    setLevelTag('Good');
   //    setBgColor('green');
   //    // setBoyImg('')
   // }else if(level == 2){
   //   setLevelTag('Fair');
   //   setBgColor('lime');
   // }else if(level == 3){
   //   setLevelTag('Moderate');
   //   setBgColor('yellow');
   // }else if(level == 4){
   //   setLevelTag('Unhealthy');
   //   setBgColor('orange');
   // }else{
   //   setLevelTag('Hazaradus');
   //   setBgColor('red');
   // }

   if(level == 1){
      console.log(level,'inside if');
     label = 'Good';
     bgColor = 'bg-green-400';
     boyImg = 'src/assets/level1_boy.png';
     console.log(bgColor);
   }else if(level == 2){
     label = 'Fair';
     bgColor = 'bg-lime-400';
     boyImg = 'src/assets/level2_boy.png';
   }else if(level == 3){
     label = 'Moderate';
     bgColor = 'bg-yellow-400';
     boyImg = 'src/assets/level3_boy.png';
   }else if(level == 4){
     label = 'Unhealthy';
     bgColor = 'bg-orange-400';
     boyImg = 'src/assets/level4_boy.png';
   }else{
     label = 'Hazaradus';
     bgColor = 'bg-red-400';
     boyImg = 'src/assets/level5_boy.png';
   }
    // console.log(aqiData);
    return (
      <div className="bg-[url('src/assets/bg_pollution.jpg')] bg-no-repeat bg-cover rounded-md w-10/12 mx-auto shadow-xl">
        <div className={`${bgColor} rounded-md p-5 bg-opacity-65 flex flex-wrap`}>
         <div className='p-5 ml-3'>
           <h4 className='font-normal text-2xl'><i className="fa-solid fa-location-dot text-red-600"></i> {city}</h4> 
           <div className='w-72 h-44 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-center shadow-md mt-5'>
           <h3 className='my-5'><span className='text-6xl font-semibold'>{level}</span> AQI</h3>
           <p>Air quality is <span className={`py-2 px-5 ${bgColor} rounded-md ml-2 font-medium shadow-md`}>{label}</span></p>
           </div>
         </div>
           <img className='mt-10' src={boyImg} />
           <div className='my-6 ml-auto mr-5'>
             {/* <div className='text-center text-xs font-medium text-slate-800'>
                <p>Good</p>
                <div className='w-28 h-1.5 bg-green-500 rounded-l-md my-1'></div>
                <p>1</p>
             </div>
             <div className='text-center text-xs font-medium text-slate-800'>
                <p>Fair</p>
                <div className='w-28 h-1.5 bg-lime-400 my-1'></div>
                <p></p>
             </div>
             <div className='text-center text-xs font-medium text-slate-800'>
                <p>Moderate</p>
                <div className='w-28 h-1.5 bg-yellow-400 my-1'></div>
                <p>3</p>
             </div>
             <div className='text-center text-xs font-medium text-slate-800'>
                <p>Unhealthy</p>
                <div className='w-28 h-1.5 bg-orange-400 my-1'></div>
                <p>4</p>
             </div>
             <div className='text-center text-xs font-medium text-slate-800'>
                <p>Hazardous</p>
                <div className='w-28 h-1.5 bg-red-500 rounded-r-md my-1'></div>
                <p>5</p>
             </div> */}
             <div className='flex text-sm gap-2 p-3 w-40 bg-slate-50 rounded-md mb-2'>
               <div className='h-5 w-5 flex items-center justify-center bg-green-600 rounded-sm'>1</div>
               <p className=' text-slate-900'>Good</p>
             </div>
             <div className='flex text-sm gap-2 p-3 w-40 bg-slate-50 rounded-md mb-2'>
               <div className='h-5 w-5 flex items-center justify-center bg-lime-600 rounded-sm border'>2</div>
               <p className=' text-slate-900'>Fair</p>
             </div>
             <div className='flex text-sm gap-2 p-3 w-40 bg-slate-50 rounded-md mb-2'>
               <div className='h-5 w-5 flex items-center justify-center bg-yellow-600 rounded-sm'>3</div>
               <p className=' text-slate-900'>Moderate</p>
             </div>
             <div className='flex text-sm gap-2 p-3 w-40 bg-slate-50 rounded-md mb-2'>
               <div className='h-5 w-5 flex items-center justify-center bg-orange-600 rounded-sm'>4</div>
               <p className=' text-slate-900'>Poor</p>
             </div>
             <div className='flex text-sm gap-2 p-3 w-40 bg-slate-50 rounded-md mb-2'>
               <div className='h-5 w-5 flex items-center justify-center bg-red-600 rounded-sm'>5</div>
               <p className=' text-slate-900'>Hazardus</p>
             </div>
           </div>
        </div>
      </div>
    )
}


export default AQIcard;