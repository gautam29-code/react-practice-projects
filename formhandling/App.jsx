import From from "./component/From";
import Login from "./component/login";
import Reg from "./component/Reg";


function App() {
  return (<>
     <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <span className="navbar-brand">from</span>
      </div>
    </nav>
    {/* <From/> */}
    {/* <Login/> */}
    <Reg/>
  </>)
}
export default App;