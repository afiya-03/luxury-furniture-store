import { useEffect,useState } from "react";


function BackToTop(){


const [show,setShow]=useState(false);



useEffect(()=>{


const scrollHandler=()=>{


if(window.scrollY > 300){


setShow(true);


}

else{


setShow(false);


}


};



window.addEventListener(
"scroll",
scrollHandler
);



return()=>{


window.removeEventListener(
"scroll",
scrollHandler
);


};


},[]);





const goTop=()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


};




return(


<>


{

show &&


<button

className="top"

onClick={goTop}

>

⬆️

</button>


}



</>


);


}



export default BackToTop;