import { useContext } from "react";
import User from "./context";

function Profile() {
  const name = useContext(User);

  return (
    <>
      <h1>Name: {name}</h1>
    </>
  );
}

export default Profile;
