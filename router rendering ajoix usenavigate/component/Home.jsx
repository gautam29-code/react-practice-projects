import { Link } from "react-router-dom";
import Usefetch from "./Customhook";
function Home(){
    Usefetch("https://fakestoreapi.com/products")
    return(<>
    <h1>Home page</h1>
    <Link to="/product"><button className="btn btn-warning">viewProduct</button></Link>
    </>)
}export default Home;