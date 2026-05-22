function Child({count,oninc}){
    return(<>
    <h2>count:{count}</h2>
    <button className="btn btn-warning" onClick={oninc}>increment</button>

    </>)
}export default Child;
