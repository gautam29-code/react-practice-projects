function Layout({ product, senddata }) {

  return (
    <div className="container-fluid">
      <div className="row">
        {product.map(({ id, name, price, imgurl, rating, qty }) => (
          <div className="col-md-4" key={id}>
            <div className="card">
              <div className="card-header text-center">
                <img src={imgurl} alt={name} height={200} width={200} />
              </div>

              <div className="card-body text-center">
                <h4>{name}</h4>
                <p>₹ {price}</p>
                <p>⭐ {rating}</p>

                <button
                  className="btn btn-warning me-2"
                  onClick={() => senddata(id, "dec")}
                >
                  -
                </button>

                <span>{qty}</span>

                <button
                  className="btn btn-warning ms-2"
                  onClick={() => senddata(id, "inc")}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}export default Layout;
