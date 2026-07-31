import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import AgeCalculator from "../pages/AgeCalculator";

import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes(){

return(

<Routes>

{/* Login Page */}

<Route
path="/"
element={<Login/>}
/>


{/* Register Page */}

<Route
path="/register"
element={<Register/>}
/>


{/* Protected Dashboard */}

<Route

path="/dashboard"

element={

<ProtectedRoute>

<Dashboard/>

</ProtectedRoute>

}

/>


{/* Protected Age Calculator */}

<Route

path="/age-calculator"

element={

<ProtectedRoute>

<AgeCalculator/>

</ProtectedRoute>

}

/>

</Routes>

)

}


export default AppRoutes;