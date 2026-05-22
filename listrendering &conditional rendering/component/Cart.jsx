function Cart({ product }) {
  return (
    <div className="card">
      <img src={product.imgurl} className="card-img-top" alt={product.name} />
      <div className="card-body text-center">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">Price: ₹{product.price}</p>
        <p>Qty: {product.qty}</p>
      </div>
    </div>
  );
}

export default Cart;
