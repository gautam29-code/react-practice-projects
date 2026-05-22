import { Component } from "react";

class Child extends Component{
    constructor(){
        super()
        console.log("Child constructor is executed")
    }
    componentDidMount(){
        console.log("child componentDidmount is executed")
    }

    render(){
        console.log("child render is executed")
        return(<>
        <h1>i love you bunty</h1>    
        </>)
    }
}export default Child;