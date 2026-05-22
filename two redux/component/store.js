import { createStore, combineReducers } from "redux";
import CountReducer from "./CountReducer";
import Usereducer from "./Usereducer";



const rootReducer = combineReducers({
  counter: CountReducer,
  user: Usereducer
});

const store = createStore(rootReducer);

export default store;
