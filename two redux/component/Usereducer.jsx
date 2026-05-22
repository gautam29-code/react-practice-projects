const initialState = {
  username: "",
  isLoggedIn: false
};

function Usereducer(state = initialState, action) {
  switch (action.type) {
    case "login":
      return {
        ...state,
        username: action.payload,
        isLoggedIn: true
      };

    case "logout":
      return {
        ...state,
        username: "",
        isLoggedIn: false
      };

    default:
      return state;
  }
}

export default Usereducer;
