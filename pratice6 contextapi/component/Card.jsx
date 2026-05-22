import { useContext } from "react";
import User from "./context";
function Card() {
    let{theme,settheme}=useContext(User)
    return (<>



        <nav className="navbar navbar-light bg-light">
            <a className="navbar-brand" href="#">
                <img src="/docs/4.0/assets/brand/bootstrap-solid.svg" width="30" height="30" alt=""/>
            </a>
            <a className="navbar-brand" href="#">Navbar</a>
        </nav>
    </>)
} export default Card;
