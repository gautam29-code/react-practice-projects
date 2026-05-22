import { useState } from "react";
import { Herodata } from "../utils/herodata";

let data=Herodata()
export function Herolist({ onRowSelect }) {
  const [list] = useState(data);

  return (
    <section>
      <h1>HeroList:-</h1>

      <table className="table table-hover">
        <thead className="table text-center">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Movies</th>
            <th>Age</th>
            <th>Place</th>
          </tr>
        </thead>

        <tbody className="text-center">
          {list.map((hero) => (
            <tr
              key={hero.id}
              style={{ cursor: "pointer" }}
              onClick={() => onRowSelect(hero)}
            >
              <td>{hero.id}</td>
              <td>{hero.name}</td>
              <td>{hero.movies}</td>
              <td>{hero.age}</td>
              <td>{hero.place}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
