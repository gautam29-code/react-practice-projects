import { Component } from "react";

export class Product extends Component {
  constructor() {
    super();

    this.increment = this.increment.bind(this);
    this.decrement = this.decrement.bind(this);

    this.state = {
      Product: {
        id: 1,
        pname: "Biriyani",
        imgurl:
          "https://img.freepik.com/premium-photo/chicken-biryani-biriyani-served-plate-isolated-table-top-view-indian-spicy-food_689047-3926.jpg?w=2000",
        price: 390,
        qty: 0
      }
    };
  }


  increment() {
    this.setState(prevState => ({
      Product: {
        ...prevState.Product,
        qty: prevState.Product.qty + 1
      }
    }));
  }

  decrement() {
    this.setState(prevState => ({
      Product: {
        ...prevState.Product,
        qty: prevState.Product.qty > 0
          ? prevState.Product.qty - 1
          : 0
      }
    }));
  }

  render() {
    const { pname, price, qty, imgurl } = this.state.Product;

    return (
      <>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-4 m-auto">
              <div className="card text-center">
                <div className="card-header">
                  <img src={imgurl} alt={pname} height={200} width={200} />
                </div>

                <div className="card-body">
                  <h2>{pname}</h2>
                  <h4>Price: ₹{price}</h4>
                  <h4>Quantity: {qty}</h4>
                  <h4>Total: ₹{price * qty}</h4>

                  <button
                    className="btn btn-danger me-2"
                    onClick={this.decrement}
                  >
                    -
                  </button>

                  <button
                    className="btn btn-success"
                    onClick={this.increment}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default Product;
