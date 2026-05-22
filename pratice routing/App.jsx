import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import About from "./component/About";
import Setting from "./component/Setting";
import Nofound from "./component/Nofound";
import Profile from "./component/Profile";
import Details from "./component/details";

function App() {
  return (<>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/setting" element={<Setting />}>
          <Route path="profile" element={<Profile />} />
          <Route path="details" element={<Details />} />
        </Route>

        <Route path="*" element={<Nofound />} />
      </Routes>
    </BrowserRouter>
  </>)
} export default App;
