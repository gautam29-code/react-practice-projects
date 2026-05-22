import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    let navigate=useNavigate()
    return (<>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <a className="navbar-brand" href="#">Navbar</a>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav">
                    <li className="nav-item active">
                        <Link className="nav-link" to="/home">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/about">about</Link>
                    </li>
                    <li className="nav-item">
                       <Link className="nav-link" to="/setting">setting</Link>
                    </li>
                    <li>
                        <button className="btn btn-warning" onClick={()=>navigate(-1)}>-</button>
                    </li>
                    <li><button className="btn btn-warning" onClick={()=>navigate(+1)}>+</button></li>
                </ul>
            </div>
        </nav>
    </>)
} export default Navbar;