import { useState } from "react";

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

function Product() {
  const [products, setProducts] = useState(data);
  const [logedin, setlogedin] = useState(false);

  function handleInc(id) {
    setProducts((prev) =>
      prev.map((obj) =>
        obj.id === id
          ? obj.qty < obj.avilablity
            ? { ...obj, qty: obj.qty + 1 }
            : obj
          : obj
      )
    );
  }

  function handleDec(id) {
    setProducts((prev) =>
      prev.map((obj) =>
        obj.id === id && obj.qty > 0 ? { ...obj, qty: obj.qty - 1 } : obj
      )
    );
  }

  function grandtotal() {
    let total = 0;
    for (let item of products) {
      total = total + item.qty * item.price;
    }
    return total;
  }

  function handlelogedin() {
    setlogedin(true);
  }

  function handlelogedout() {
    setlogedin(false);
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand">list rendering</span>
        </div>
        <div>
          {logedin ? (
            <button onClick={handlelogedout} className="btn btn-outline-light">
              Logout
            </button>
          ) : (
            <button onClick={handlelogedin} className="btn btn-light mx-2">
              Login
            </button>
          )}
        </div>
      </nav>


      <section className="text-center mt-3">
        {logedin ? <h1>welcome user</h1> : <h1>welcome guest</h1>}
      </section>

      {logedin && (<>
        <section>
        <h1>product list-:</h1>
        </section>
        <section className="container-fluid mt-4">
          <div className="row">
            <table className="table table-bordered text-center">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Price (₹)</th>
                  <th>Rating</th>
                  <th>Availability</th>
                  <th>Quantity</th>
                  <th>Total Price (₹)</th>
                </tr>
              </thead>

              <tbody>
                {products.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={item.imgurl}
                        alt={item.name}
                        width="80"
                        height="60"
                        style={{ borderRadius: "8px" }}
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>{item.price}</td>
                    <td>{item.rating} ⭐</td>

                    <td>
                      {item.avilablity === 0 && (
                        <h6 className="text-danger">Out of stock</h6>
                      )}
                      {item.avilablity > 0 && item.avilablity <= 10 && (
                        <h6 className="text-warning">
                          Only {item.avilablity} left
                        </h6>
                      )}
                      {item.avilablity > 10 && (
                        <h6 className="text-success">In stock</h6>
                      )}
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDec(item.id)}
                        disabled={item.qty === 0}
                      >
                        -
                      </button>
                      <span className="mx-2">{item.qty}</span>
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => handleInc(item.id)}
                        disabled={item.qty >= item.avilablity}
                      >
                        +
                      </button>
                    </td>
                    <td>{item.price * item.qty}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={5}></td>
                  <td>grand-total</td>
                  <td className="testsucess">{grandtotal()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </>)}
    </>
  );
}

export default Product;
