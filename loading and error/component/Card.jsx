function Card({product}) {
    return (<>
        <div className="col-md-4" key={product.id}>
            <div className="card h-100 shadow">
                <div className="card-head text-center p-3">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="img-fluid"
                        style={{ height: "180px", objectFit: "contain" }}
                    />
                </div>

                <div className="card-body">
                    <h6 className="card-title">{product.title}</h6>
                    <h5 className="text-success">₹ {product.price}</h5>
                    <p className="card-text">
                        {product.description.slice(0, 70)}...
                    </p>
                </div>
            </div>
        </div>
    </>)
} export default Card;