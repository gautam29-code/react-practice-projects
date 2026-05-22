import { useState } from "react"
import { Child } from "./Children"

export function Parent(){
    let[name,setname]=useState("biriyani")
    return(<>
  <section className="container-fluid">
      <div className="row">
        <div className="col-3 m-auto">
          <Child sname={name} />
          
        </div>
        <div className="col-3 m-auto">
          <Child sname={name} />
          
        </div>
        <div className="col-3 m-auto">
          <Child sname={name} />
          
        </div>
        
      </div>
    </section>
    
    </>)

}