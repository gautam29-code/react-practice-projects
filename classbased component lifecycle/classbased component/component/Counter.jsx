import { Component } from "react";

export default class Counter extends Component{
    constructor(){
        super()
        this.increment=this.increment.bind(this)
        this.decrement=this.decrement.bind(this)
        this.state={count:0}
    }
    increment(){
        this.setState({count:this.state.count+1})
    }
    decrement(){
        this.state.count>0?this.setState({count:this.state.count-1}):0
    }


    render(){
        return(<>
        <div className="contsiner-fluid">
            <div className="row">
                <div className="col-md-4 m-auto">
                    <div className="card text-center">
                        <div className="card-header">
                            <h1>Counter</h1>
                        </div>
                        <div className="card-body">
                            <h1>count:<span>{this.state.count}</span></h1>
                            <button className="btn btn-warning" onClick={this.decrement}>dec</button>
                            <button className="btn btn-warning" onClick={this.increment}>inc</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        </>)

    }

}