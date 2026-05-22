import { useEffect, useState } from "react";
import Load from "./Loading";
import Card from "./Card";
import Error from "./Error";

function Home() {
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => {
        if (!res.ok) throw new Error("Error");
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (isLoading) return <Load />;
  if (isError) return <Error />;

  return (
    <div className="container mt-4">

      {/* 🔹 PRODUCT DETAILS */}
      {selectedProduct && (
        <div className="card mb-4 p-3 shadow">
          <button
            className="btn btn-sm btn-danger mb-2"
            onClick={() => setSelectedProduct(null)}
          >
            Close
          </button>

          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            height="200"
            style={{ objectFit: "contain" }}
          />
          <h4>{selectedProduct.title}</h4>
          <h5 className="text-success">₹ {selectedProduct.price}</h5>
          <p>{selectedProduct.description}</p>
        </div>
      )}

      {/* 🔹 PRODUCT LIST */}
      <div className="row g-4">
        {products.map(product => (
          <div className="col-md-4" key={product.id}>
            <Card
              product={product}
              onImageClick={() => setSelectedProduct(product)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
