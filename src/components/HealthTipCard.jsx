import { useAqi } from "../contexts/AqiContext"
import { healthTips } from "../utils/healthTips";

const HealthTipsCard = ({setAreTipsOpen}) => {
    const {aqiData, mode} = useAqi();
    const level = aqiData.list[0].main.aqi;
    console.log(typeof(level));
    const healthLevelTips = healthTips.filter(item => item.level == level);
    console.log(healthLevelTips);
    return (
       <div className='w-12/12 h-screen mx-auto flex items-center justify-center fixed right-5 left-5 top-5 bottom-20 z-10 bg-gray-950 bg-opacity-85'>
         <div onClick={() => setAreTipsOpen(false)} className={`h-8 w-8 rounded-full flex justify-center items-center ${mode == 'light' ? 'bg-slate-950' : 'bg-slate-100'} text-slate-${mode == 'light' ? 50 : 800} absolute -top-3 -right-3 z-20 cursor-pointer`}>X</div>
         <div className={`w-3/4 mx-auto p-5 px-8 bg-slate-${mode == 'light' ? 50 : 800} rounded-md`}>
            <h3 className='text-2xl text-lime-500 font-medium'>Health Tips</h3>
            <p className='my-5 text-amber-600'>{healthLevelTips[0].summary}</p>
            <ul>
                {
                    healthLevelTips[0].tips.map(tip => <li className={`p-2 bg-slate-${mode == 'light' ? 200 : 800} text-slate-${mode == 'light' ? 900 : 50} my-2 rounded-md`}>{tip.text}</li>)
                }
            </ul>
         </div>
       </div>
    )
}

export default HealthTipsCard;