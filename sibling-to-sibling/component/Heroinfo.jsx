export function Heroinfo({ hero }) {
  if (!hero) {
    return <h5 className="text-muted">Click on a hero row</h5>;
  }

  return (
    <div className="card p-3">
      <img
        src={hero.imgurl}
        alt={hero.name}
        className="img-fluid rounded mb-3"
        style={{ height: "220px", objectFit: "cover" }}
      />

      <h3 className="text-center">{hero.name.toUpperCase()}</h3>

      <p><b>Age:</b> {hero.age}</p>
      <p><b>Movies:</b> {hero.movies}</p>
      <p><b>Height:</b> {hero.height}</p>
      <p><b>Place:</b> {hero.place}</p>
    </div>
  );
}
