import { Navigate, Outlet } from "react-router-dom";

function Protectedpages(){
    const token = localStorage.getItem('token');
    if (!token) {
        alert('You need to be login to acess this service')
        return <Navigate to="/users" replace />;
    }
    return <Outlet/>
}

export default Protectedpages;