import { NavLink, useNavigate } from "react-router";
import { useAqi } from "../contexts/AqiContext";
// import { useAuth } from "../contexts/AuthContext";
import AuthModal from "../models/AuthModel";
import { useState } from "react";

//previous
const Navbar = () => {
    const navigate = useNavigate();
    const {mode,setMode} = useAqi();
    const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).username : null);

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    alert("Logged out successfully!");
  };
  console.log(mode);
    return (
        <>
        <header className={`h-14 flex items-center px-6 justify-between shadow-md ${mode == 'light' ? 'text-slate-800' : 'text-slate-50'} fixed w-screen z-10 ${mode == 'light' ? 'bg-slate-50' : 'bg-slate-700'}`}>
            <div className='flex items-center'>
               <i className="fa-solid fa-wind text-blue-400"></i>
               <h2 className='text-blue-500 font-medium text-xl' onClick={() => navigate('/')}>AirCare</h2>
            </div>
            <nav className={`flex gap-10 text-sm font-medium`}>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </nav>  
            {
                console.log('inside nav', mode)
            } 
            <div className='flex gap-2 text-sm'>
                <button className={`py-1 px-3 rounded-md ${mode === 'light' ? 'bg-slate-900' : 'bg-slate-100'} ${mode === 'light' ? 'text-slate-50' : 'text-slate-800'}`} onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>{mode === 'light' ? 'Dark' : 'Light'}</button>
                <button className="py-1 px-3 rounded-md bg-blue-500 text-slate-50" onClick={() => (user ? handleLogout() : setIsModalOpen(true))}>{user ? "Logout" : "Login"}</button>
            </div> 
            {
                console.log('inside nav2', mode)
            } 
            
        </header>
        {/* <AuthModal
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
      /> */}
      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onLogin={handleLogin}
      />    
      </>
        
    )
}


export default Navbar;