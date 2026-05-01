import { useNavigate } from "react-router";

const Footer = () => {
    const navigate = useNavigate();
    return (
        <div className='bg-green-900 absolute w-screen text-slate-50 text-center pt-5 leading-10'>
            <h2 className='text-2xl font-medium'>Your Health - Our Safety</h2>
            <p>If you have any query, feel free to contact us.</p>
            <button className='bg-amber-600 px-3 py-2 text-sm rounded' onClick={() => navigate('/contact')}>Contact Us</button>
            <div className='py-2 border-t-2 border-slate-600 mx-3 mt-2'>All Rights Reserved © 2025 Air Quality Tracker</div>
        </div>
    )
}

export default Footer;  