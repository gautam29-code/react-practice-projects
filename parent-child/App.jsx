import { Parent } from "./component/Parent";

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand">from</span>
          <button className="btn btn-warning mr-2">login</button>
        </div>
      </nav>
      <Parent/>
      
    </>
  );
}

export default App;
