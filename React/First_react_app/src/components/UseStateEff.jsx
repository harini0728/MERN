import { useState } from "react";

// function UseStateEff()
// {
//     //var num=2;
//     // const[num,setNum]=useState(2);
//     let isActive=false;
//     return(
//         <>
//         <h3>We got number :{num}</h3>
//         <button
//         onClick={()=>
//             //num=num+1;
//             setNum(num+1)
//         }>Click</button>
//         </>
//     )
// }



function UseStateEff()
{
    let isActive=false;
    return (
        <>
        <button onClick={()=>{
            (isActive)?alert("Button Clicked"):console.log("Button Closed")}}>Click</button>
        </>
    )
}
export default UseStateEff;