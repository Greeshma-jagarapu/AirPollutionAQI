import { useAqi } from "../contexts/AqiContext"

export const Contact = () => {
    const {mode} = useAqi();
    return (
        <div className={`h-screen pt-28 text-center ${mode == 'light' ? 'bg-slate-50' : 'bg-slate-800'} ${mode == 'light' ? 'bg-slate-50' : 'bg-slate-800'} ${mode == 'light' ? 'text-slate-900' : 'text-slate-50'}`}>
            <h2 className='text-2xl'>Contact Us</h2>
            <p className='my-5'>Contact us if you have any query by sending your name and quering through below form.</p>
            <form className={`${mode == 'light' ? 'bg-slate-200' : 'bg-slate-600'} w-1/2 mx-auto p-5 rounded-md`}>
                <div>
                <input className={`${mode == 'light' ? 'bg-slate-100' : 'bg-slate-700'} w-full p-2 rounded-sm outline-none`} type='text' placeholder="Your Full Name" />
                </div>
                <div className='my-3'>
                    <textarea className={`${mode == 'light' ? 'bg-slate-100' : 'bg-slate-700'} w-full h-36 rounded-sm outline-none p-2`}></textarea>
                </div>
                <button className='bg-green-600 text-sm p-2 px-3 rounded-sm text-slate-50 font-medium'>Send Query</button>
            </form>
        </div>
    )
}