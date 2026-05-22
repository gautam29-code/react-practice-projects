import { useState } from "react";
import { Heroinfo } from "./Heroinfo";
import { Herolist } from "./Herolist";


export function Heroapp() {
  const [selectedHero, setSelectedHero] = useState(null);

  return (
    <section className="container mt-4">
      <div className="row">
        <div className="col-8">
          <Herolist  onRowSelect={setSelectedHero} />
        </div>

        <div className="col-4">
          <Heroinfo hero={selectedHero}/>
        </div>
      </div>
    </section>
  );
}

