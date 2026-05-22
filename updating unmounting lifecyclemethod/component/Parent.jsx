import { Component } from "react";
import Child from "./Child";

export class Parent extends Component{
    constructor(){
        super()
        console.log("parent constructor is executed")
        this.state={count:0,toggle:false}
    }
    componentDidMount(){
        console.log("parent componentDidmount is executed")
    }
    increment(){
        this.setState({count:this.state.count+1})
    }
    handletoggle(){
        this.setState({toggle:!this.state.toggle})
    }
    componentDidUpdate(prevProps,prevState){
        console.log("parent component did")
        console.log(prevState)
        console.log(this.state)
    }

    render(){
        console.log("parent render is executed")
        return(<>
        <h1>counter</h1>
        <h2>{this.state.count}</h2>
        <button className="btn btn-warning" onClick={()=>this.increment()}>inc</button> 
        <button className="btn btn-primary" onClick={()=>this.handletoggle()}>toggle</button>
        {
            this.state.toggle &&<Child/>
        }

        </>)
    }
}