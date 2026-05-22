import { Component } from "react";

let data = [
  {
    id: 1,
    name: "leo",
    imgurl:
      "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    rating: 4.5,
    date: "23-03-25"
  },
  {
    id: 2,
    name: "fifty-shades",
    imgurl:
      "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    rating: 4.5,
    date: "23-06-25"
  },
  {
    id: 3,
    name: "bahubali",
    imgurl:
      "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    rating: 4.5,
    date: "23-04-25"
  },
  {
    id: 4,
    name: "pushpa",
    imgurl:
      "https://tse3.mm.bing.net/th/id/OIP.nGYBMHuGioNO2U3YXPu1MgHaFj?pid=Api&P=0&h=180",
    rating: 4.5,
    date: "23-03-25"
  }
];

class Product extends Component {
  constructor() {
    super();
    this.state = {
      Product: data,
      selectedMovie: null
    };
  }

  handleViewMore = (movie) => {
    this.setState({ selectedMovie: movie });
  };

  render() {
    const { Product, selectedMovie } = this.state;

    return (
      <>
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container-fluid">
            <span className="navbar-brand">List Rendering</span>
          </div>
        </nav>

        <section className="text-center mt-3">
          <h2>Movie List</h2>
        </section>

        <section className="container-fluid mt-4">
          <div className="row">
            <div className="col-10 m-auto">
              <table className="table table-bordered text-center">
                <thead className="table-dark">
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Rating</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {Product.map((item) => (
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
                      <td>
                        <button
                          className="btn btn-sm btn-info"
                          onClick={() => this.handleViewMore(item)}
                        >
                          View More
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {selectedMovie && (
                <div className="alert alert-success mt-3 text-center">
                  <h5>{selectedMovie.name}</h5>
                  <p>Rating: {selectedMovie.rating}</p>
                  <p>Release Date: {selectedMovie.date}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </>
    );
  }
}

export default Product;
