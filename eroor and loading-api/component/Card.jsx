
function Card({ product, onImageClick }) {
  return (
    <div className="card h-100 shadow">
      <div className="card-head text-center p-3">
        <img
          src={product.image}
          alt={product.title}
          height="180"
          style={{ objectFit: "contain", cursor: "pointer" }}
          onClick={onImageClick}  
        />
      </div>

      <div className="card-body">
        <h6>{product.title}</h6>
        <h5 className="text-success">₹ {product.price}</h5>
      </div>
    </div>
  );
}

export default Card;
