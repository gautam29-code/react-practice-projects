
import { useState } from "react";

const data = [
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

function Product() {
  const [items, setItems] = useState(data);

  // ✅ Increment Quantity
  function handleInc(id) {
    setItems(prev =>
      prev.map(item =>
        item.id === id && item.qty < item.avilablity
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  }

  // ✅ Decrement Quantity
  function handleDec(id) {
    setItems(prev =>
      prev.map(item =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  }



  return (
    <>
      <section className="container mt-4">
        <h1 className="text-center">🍽 Product List</h1>
      </section>

      <section className="container mt-4">
        <table className="table table-bordered table-warning text-center">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Price (₹)</th>
              <th>Rating</th>
              <th>Availability</th>
              <th>Quantity</th>
              <th>Total (₹)</th>
            </tr>
          </thead>

          <tbody>
            {items.map(item => {
              const {
                id,
                imgurl,
                name,
                price,
                rating,
                avilablity,
                qty,
              } = item;

              return (
                <tr key={id}>
                  <td>
                    <img src={imgurl} alt={name} width="80" />
                  </td>
                  <td>{name}</td>
                  <td>{price}</td>
                  <td>{rating}</td>
                  <td>
                    {avilablity > 0 ? "Available" : "Out of Stock"}
                  </td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm me-2"
                      onClick={() => handleDec(id)}
                      disabled={qty === 1}
                    >
                      ➖
                    </button>

                    <strong>{qty}</strong>

                    <button
                      className="btn btn-success btn-sm ms-2"
                      onClick={() => handleInc(id)}
                      disabled={qty === avilablity || avilablity === 0}
                    >
                      ➕
                    </button>
                  </td>

                  <td>{price * qty}</td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr>
              <th colSpan="6" className="text-end">
                Grand Total :
              </th>
              <th>₹ {grandTotal}</th>
            </tr>
          </tfoot>
        </table>
      </section>
    </>
  );
}

export default Product;
