import Navbar from "../components/Navbar";
import {Link} from "react-router-dom";

function Dashboard(){

return(

<div>

<Navbar/>

<div className="min-h-screen bg-gradient-to-br from-purple-100 via-indigo-100 to-pink-100 flex flex-col items-center justify-center px-6 py-10">

<h1 className="text-5xl font-bold text-purple-700 mb-5">

Welcome to Dashboard

</h1>

<p className="text-3xl text-gray-600 text-center max-w-2xl mb-10">

Calculate your exact age easily

</p>

<Link

to="/age-calculator"

className="bg-purple-600 text-white px-6 py-3 rounded text-2xl">

Start Calculator

</Link>

</div>

</div>

)

}

export default Dashboard;