import { useEffect, useState } from "react";

function Home() {
  let [data, setdata] = useState([]);
 


  useEffect(() => {
    fetch("https://fakestoreapi.com/products/1")
      .then(res => res.json())
      .then(data => setdata([data]))
      .catch(err => console.log(err));
  }, []);


  useEffect(() => {
    async function fetchapi() {
      try {
        let res = await fetch("https://fakestoreapi.com/products");
        let data = await res.json();   
        setdata(data)            
      } catch (err) {
        console.log(err);
      }
    }

    fetchapi();  
  }, []);

  return (
    <>
      {data.map(product => (
        <h1 key={product.id}>{product.title}</h1>
      ))}
    </>
  );
}

export default Home;
