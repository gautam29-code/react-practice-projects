function Butto() {

  function handleClick(e) {
    console.log(e);       
    console.log(e.target); 
  }

  return (
    <>
      <h1>Hello</h1>
      <button 
        className="btn btn-warning"
        onClick={handleClick}
      >
        Pass
      </button>
    </>
  );
}export default Butto;
