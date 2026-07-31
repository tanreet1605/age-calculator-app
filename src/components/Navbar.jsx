import {useAuth} from "../context/AuthContext";
import {useNavigate} from "react-router-dom";

function Navbar(){

const {logout,currentUser}=useAuth();

const navigate=useNavigate();

const handleLogout=()=>{

logout();

navigate("/");

}

return(

<nav className="bg-purple-600 text-white p-4 flex justify-between">

<h1 className="text-3xl font-bold">

Age Calculator

</h1>

<div>

<span className="mr-5 text-3xl font-bold">

Hello, {currentUser?.name}

</span>

<button

onClick={handleLogout}

className="bg-white text-xl text-purple-600 px-4 py-1 rounded">

    
Logout

</button>

</div>

</nav>

)
}

export default Navbar;