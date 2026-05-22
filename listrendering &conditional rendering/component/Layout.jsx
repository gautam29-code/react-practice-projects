import { useState } from "react";
import Cart from "./Cart";

let data = [
  {
    id: 101,
    name: "iPhone 17",
    price: 70000,
    imgurl: "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    qty: 1,
  },
  {
    id: 102,
    name: "iPhone 17 Pro",
    price: 80000,
    imgurl: "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    qty: 1,
  },
  {
    id: 103,
    name: "iPhone 17 Pro Max",
    price: 90000,
    imgurl: "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    qty: 1,
  },
  {
    id: 104,
    name: "iPhone 17 Mini",
    price: 60000,
    imgurl: "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    qty: 1,
  },
];

function Layout() {
  const [products, setProducts] = useState(data);
  

  return (
    <>
      <section className="container-fluid mt-3">
        <div className="row">
          {products.map((item) => (
            <div className="col-md-3 mb-3" key={item.id}>
              <Cart product={item} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Layout;
