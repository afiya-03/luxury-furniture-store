import { useState } from "react";

import ThemeContext from "./ThemeContext";



function ThemeProvider({children}) {



const [darkMode,setDarkMode] = useState(()=>{


return localStorage.getItem("theme") === "dark";


});






const toggleTheme = ()=>{


setDarkMode((previous)=>{


const newMode = !previous;



if(newMode){


document.documentElement.classList.add("dark");


localStorage.setItem(
"theme",
"dark"
);


}

else{


document.documentElement.classList.remove("dark");


localStorage.setItem(
"theme",
"light"
);


}



return newMode;


});


};






return(


<ThemeContext.Provider


value={{

darkMode,

toggleTheme

}}


>


{children}


</ThemeContext.Provider>


);


}



export default ThemeProvider;