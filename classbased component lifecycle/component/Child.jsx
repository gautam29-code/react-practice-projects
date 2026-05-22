import { Component } from "react"

export class Child extends Component{
  constructor(){
    super()
    console.log("B construct is executed")
  }
  componentDidMount(){
    console.log("B componnentdidmount is executed")
  }
  render(){
    console.log("B render is executed")
    return(<>
   
    </>)
  }
}