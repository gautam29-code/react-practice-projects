
import React from "react";
import { useState } from "react";
import { Nav } from "./component/Navbar";
import Tform from "./component/Todoform";
import Todolist from "./component/Todolist";

function App() {
  let [input, setinput] = useState([]);   // all tasks
  let [edit, setedit] = useState(null);   // current task to edit

  function reciveddata(newtask) {
    // if id already exists -> update
    let exists = input.some(item => item.id === newtask.id);

    if (exists) {
      let updated = input.map(item =>
        item.id === newtask.id ? { ...item, task: newtask.task, ischecked: newtask.ischecked } : item
      );
      setinput(updated);
    } else {
      // new task -> add
      setinput([...input, newtask]);
    }

    // after update/add, stop editing
    setedit(null);
  }

  function deleteTask(id) {
    setinput(input.filter(item => item.id !== id));
    // if deleting the one being edited, clear edit
    if (edit && edit.id === id) {
      setedit(null);
    }
  }

  function toggleCheck(id) {
    let updated = input.map(item =>
      item.id === id
        ? { ...item, ischecked: !item.ischecked }
        : item
    );
    setinput(updated);
  }

  function handleedit(id) {
    console.log("edit id:", id);
    let toEdit = input.find(item => item.id === id);
    if (toEdit) {
      setedit(toEdit);
    }
  }

  return (
    <>
      <Nav />

      {/* key is the trick -> remounts form when edit changes */}
      <Tform
        key={edit ? edit.id : "new"}
        senddata={reciveddata}
        edit={edit}
      />

      <Todolist
        task={input}
        onDelete={deleteTask}
        onToggle={toggleCheck}
        onedit={handleedit}
      />
    </>
  );
}

export default App;
