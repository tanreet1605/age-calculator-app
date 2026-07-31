import {useState} from "react";
import Navbar from "../components/Navbar";
import AgeResult from "../components/AgeResult";
import calculateAge from "../utils/calculateAge";

function AgeCalculator(){

const [dob,setDob]=useState("");

const [age,setAge]=useState(null);

const handleCalculate=()=>{

if(dob){

setAge(
calculateAge(dob)
);

}
}

return(

<div>

<Navbar/>
<div className="min-h-screen bg-gradient-to-br from-purple-100 via-indigo-100 to-pink-100 flex items-center justify-center px-6 py-10"> 
    
    <div className="bg-white w-full max-w-2xl min-h-[350px] rounded-3xl shadow-2xl p-12 flex flex-col justify-center"> 
        
        <h1 className="text-5xl font-bold text-center text-purple-700 mb-4"> 


Age Calculator

</h1>

<input

type="date"

value={dob}

onChange={(e)=>setDob(e.target.value)}

className="border p-2 h-9 w-full rounded mb-4"/>

<button

onClick={handleCalculate}

className="mt-5 bg-purple-600 h-8 text-white w-full p-2 rounded mb-4 font-semibold text-2xl">

Calculate Age

</button>

{
age && 
<AgeResult age={age}/>
}

</div>

</div>

</div>

)
}

export default AgeCalculator;