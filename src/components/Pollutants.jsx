import { useAqi } from "../contexts/AqiContext";

const Pollutants = () => {
    const {aqiData,mode} = useAqi();
    const pollutants = aqiData.list[0].components
    return (
        <div className={`m-5 bg-slate-${mode == 'light' ? 500 : 700} p-5 my-10 shadow-md`}>
            <h3 className='text-xl text-amber-600'>Pollutants</h3>
            <div className='flex gap-2 flex-wrap mt-3'>
              {
                pollutants && Object.entries(pollutants).map(([key,value]) => 
                   <div className='h-20 w-32 flex justify-center items-center rounded-md bg-purple-200 border-l-4 border-violet-400 hover:translate-y-2'>
                      <span>{key}</span>
                      <span>{value}</span>
                   </div>)
              }
            </div>
        </div>
    )
}

export default Pollutants;