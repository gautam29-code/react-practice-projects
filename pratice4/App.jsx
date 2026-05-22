import { useState } from "react";
import Layout from "./component/Layout";
let data = [
  {
    id: 1,
    name: "Biriyani",
    price: 299,
    imgurl:
      "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    rating: 4.5,
    qty: 1,
    avilablity: 7,
  },
  {
    id: 2,
    name: "Chicken Lollipop",
    price: 299,
    imgurl:
      "https://tse1.mm.bing.net/th/id/OIP.qKs9Qr95QAhkYOzyXXtgzAHaEK?pid=Api&P=0&h=180",
    rating: 4.5,
    qty: 1,
    avilablity: 11,
  },
  {
    id: 3,
    name: "Chicken Tikka",
    price: 180,
    imgurl:
      "https://spicebreeze.com/wp-content/uploads/2021/06/Chicken-Tikka-sq.jpg",
    rating: 4.5,
    qty: 1,
    avilablity: 0,
  },
];



function App() {
  const [cart, setCart] = useState(data);

  function recivedata(id, type) {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id
          ? {
              ...item,
              qty: type === "inc"
              
                ? item.qty + 1
                : item.qty > 1
                ? item.qty - 1
                : 1
            }
          : item
      )
    );
  }

  return (
    <Layout product={cart} senddata={recivedata} />
  );
}export default App;

