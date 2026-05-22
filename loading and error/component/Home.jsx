
import { useEffect, useState } from "react";
import Load from "./Loading";
import Card from "./Card";


function Home() {
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    fetch("https://fakestoreapi.com/products")
      .then(res => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
        setError(true);
      });


  }, []);

  if (isLoading) {
    return <Load />;
  }


  if (isError) {
    return <Error />;
  }


  return (
    <div className="container mt-4">
      <div className="row g-4">
        {products.map(product => (
          <Card product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
}

export default Home;
