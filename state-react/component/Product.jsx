import { useState } from "react";
import Button from "./Button";

function Product() {
    let [Product, setProduct] = useState({
        id: 1,
        name: "biriyani",
        price: 299,
        imgurl: "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
        ratting: 4.5,
        qty: 0
    })
    let { name, price, ratting, qty, imgurl } = Product
    function handleinc() {
        setProduct((obj) => {
            return ({ ...obj, qty: obj.qty + 1 })
        })
    }
    // function handledec() {
    //     setProduct((obj) => ({
    //         ...obj,
    //         qty: obj.qty > 0 ? obj.qty - 1 : 0
    //     }));
    // }


    function handledec() {
        setProduct((obj) => ({
            ...obj,
            qty: obj.qty > 1 ? obj.qty - 1 : 0
        }));
    }


    return (<>
        <div className="container-fluid mt-3">
            <div className="row">
                <div className="col-3 m-auto">
                    <div className="card">
                        <div className="card-body">
                            <img src={imgurl} className="" alt="" srcset="" />
                            <h3>{name}</h3>
                            <h4>{price}</h4>
                            <h3>{ratting}</h3>

                            <Button clickFn={handledec}>➖</Button>
                            <span>{qty}</span>
                            <Button clickFn={handleinc}>➕</Button>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>)
} export default Product;