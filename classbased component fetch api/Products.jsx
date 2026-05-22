import { Component } from "react";

export class Products extends Component {
  constructor() {
    super();
    this.state = {
      products: [],
      loading: true,
      error: false
    };
  }

  

  async componentDidMount() {
    try {
      let res = await fetch("https://fakestoreapi.com/products");
      let data = await res.json();

      this.setState({
        products: data,
        loading: false
      });
    } catch (err) {
      console.log(err);
      this.setState({
        error: true,
        loading: false
      });
    }
  }

  render() {
    const { products, loading, error } = this.state;

    if (loading) return <h3>Loading...</h3>;
    if (error) return <h3>Something went wrong</h3>;

    return (
      <div className="container mt-4">
        <div className="row">
          {products.map(product => (
            <div className="col-md-3 mb-3" key={product.id}>
              <div className="card h-100 text-center p-3">
                <img
                  src={product.image}
                  alt={product.title}
                  style={{ height: "150px", objectFit: "contain" }}
                />
                <h6 className="mt-2">{product.title}</h6>
                <p>₹ {product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
