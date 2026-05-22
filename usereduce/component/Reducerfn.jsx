function reducer(state, action) {
  switch (action.type) {
    case "inc":
      return { count: state.count + action.payload };

    case "dec":
      return { count: state.count - 1 };

    case "reset":
      return { count: 0 };

    default:
      return state;
  }
}

export default reducer;
