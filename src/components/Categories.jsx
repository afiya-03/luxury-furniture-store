import "./Categories.css";


function Categories() {


const categories = [

{
icon:"🛋",
title:"Sofas",
},

{
icon:"🛏",
title:"Beds",
},

{
icon:"🍽",
title:"Dining Tables",
},

{
icon:"💼",
title:"Office Furniture",
},

{
icon:"🪑",
title:"Chairs",
},

{
icon:"📦",
title:"Storage",
},


];



return(



<section

id="categories"

className="categories"

data-aos="zoom-in"

>



<div className="categories-container">



<h2>

Featured Categories

</h2>




<p>

Explore our premium furniture collections designed for comfort,

elegance, and modern living.

</p>






<div className="categories-grid">



{

categories.map((category,index)=>(



<div

className="category-card"

key={index}

>



<div className="category-icon">

{category.icon}

</div>




<h3>

{category.title}

</h3>





</div>



))


}




</div>





</div>





</section>




);


}



export default Categories;