function Chilrenp({children,clickfn,pass}){
    return(<>
    <button className="btn btn-warning" onClick={clickfn} >{children}</button>
    
    </>)
}export default Chilrenp;