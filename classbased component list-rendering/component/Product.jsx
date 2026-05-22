import { Component } from "react";

let data = [
  {
    id: 1,
    name: "leo",
    imgurl: "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    rating: 4.5,
    date: "23-03-25",
    qty: 1
  },
  {
    id: 2,
    name: "fifty-shades",
    imgurl: "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    rating: 4.5,
    date: "23-06-25",
    qty: 1
  },
  {
    id: 3,
    name: "bahubali",
    imgurl: "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    rating: 4.5,
    date: "23-04-25",
    qty: 1
  }
];

class Product extends Component {
  constructor() {
    super();
    this.state = {
      Product: data
    };
  }


  incQty = (id) => {
    this.setState({
      Product: this.state.Product.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    });
  };
  
  decQty = (id) => {
    this.setState({
      Product: this.state.Product.map(item =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    });
  };

  render() {
    return (
      <>
        <nav className="navbar navbar-dark bg-primary">
          <span className="navbar-brand ms-3">Movie List</span>
        </nav>

        <div className="container mt-4">
          <table className="table table-bordered text-center">
            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Rating</th>
                <th>Date</th>
                <th>Qty</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {this.state.Product.map(item => (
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
                  <td>{item.rating} ⭐</td>
                  <td>{item.date}</td>
                  <td>{item.qty}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => this.incQty(item.id)}
                    >
                      +
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => this.decQty(item.id)}
                    >
                      −
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }
}

export default Product;
