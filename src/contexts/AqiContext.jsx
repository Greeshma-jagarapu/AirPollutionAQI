import { createContext, useState, useContext, useEffect } from "react";


const AqiContext = createContext();

const AqiProvider = ({children}) => {
    const [aqiData, setAqiData] = useState(null);
    const [city, setCity] = useState('India');
    const [mode,setMode] = useState('light')
    // const [mode,setMode] = useState(localStorage.getItem("theme") || "light");

    // // whenever mode changes, save it and apply to document
    // useEffect(() => {
    //     localStorage.setItem("theme", mode);
    //     document.documentElement.classList.toggle("dark", mode === "dark");
    // }, [mode]);

    return <AqiContext.Provider value={{aqiData,setAqiData,city,setCity,mode,setMode}}>
        {children}
    </AqiContext.Provider>
}

const useAqi = () => useContext(AqiContext);

export {AqiProvider,useAqi};