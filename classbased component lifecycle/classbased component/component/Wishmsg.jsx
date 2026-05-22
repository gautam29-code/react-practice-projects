import { Component } from "react";

export class Wishmsg extends Component{
    constructor(){
        super()
        this.printmsg=this.printmsg.bind(this)
        this.state={msg:"hello"}
    }
    printmsg(){
        this.setState({msg:"good evening"})

    }
    render(){
        return(<>
        <h1>msg is {this.state.msg}</h1>
        <button className="btn btn-primary"onClick={this.printmsg}> click</button>

        
        </>)
    }
}