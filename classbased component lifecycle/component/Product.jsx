import { Component } from "react";
import { Child } from "./Child";

export class Product extends Component{
  constructor(){
    super()
    console.log("A construct is executed")
  }
  componentDidMount(){
    console.log("A componnentdidmount is executed")
  }
  render(){
    console.log("A render is executed")
    return(<>
   <Child/>
   <Child/>
    </>)
  }
}