import { NavLink, Outlet } from "react-router-dom";

function Setting(){
    return(<>
    <h1 className="text-center">hello setting page</h1>
    <NavLink  className="text-center Nav-link" to="profile">Profile</NavLink>
    <NavLink to="details">Details</NavLink>
    <Outlet/>
    </>)
}export default Setting;