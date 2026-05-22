function Button(props){
    let{children,clickFn}=props
    return(<>
    <button className="btn btn-primary " onClick={clickFn}>{children}</button>
    </>)
}export default Button;