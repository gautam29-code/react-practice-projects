import {createStore} from "redux"
import Countreducer from "./CountReducer"

let store=createStore(Countreducer)

export default store;