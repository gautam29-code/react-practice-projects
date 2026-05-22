import React from "react";
import Themecontext from "./Themecontext";

function Home() {
  return (
    <Themecontext.Consumer>
      {({ theme }) => (
        <div className="container-fluid mt-4">
          <div className="row">
            <div className="col-md-4 mx-auto">
              <div className={`card ${theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"}`}>
                <div className="card-body">
                  <h1>This is context API — theme: {theme}</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Themecontext.Consumer>
  );
}

export default Home;

























// import React, { useContext } from "react";
// import Themecontext from "./Themecontext";

// export default function Nav() {
//   const { theme, setTheme } = useContext(Themecontext);

//   return (
//     <div className="container-fluid mt-4">
//       <div className="row">
//         <div className="col-md-4 mx-auto">
//           <div className={`card ${theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"}`}>
//             <div className="card-body">
//               <h1>This is context API — theme: {theme}</h1>
//               <button
//                 className="btn btn-sm btn-outline-secondary mt-2"
//                 onClick={() => setTheme(prev => (prev === "dark" ? "light" : "dark"))}
//               >
//                 Toggle Theme
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
