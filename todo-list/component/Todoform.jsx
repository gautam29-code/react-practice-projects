import { useState } from "react";

function Tform({ senddata, edit }) {
  let [task, settask] = useState(edit ? edit.task : "");

  function handleclick(e) {
    e.preventDefault();

    if (task.trim() === "") return;

    let newtask = {
      id: edit ? edit.id : Date.now(),         
      task: task,
      ischecked: edit ? edit.ischecked : false, 
    };

    senddata(newtask);   
    settask("");         
  }

  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-4 col-sm-8 mx-auto">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4">
                <h4 className="text-center mb-4 fw-bold text-primary">
                  {edit ? "Edit Task" : "Add New Task"}
                </h4>

                <form className="d-flex gap-2" onSubmit={handleclick}>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Enter the task"
                    value={task}
                    onChange={(e) => settask(e.target.value)}
                  />

                  <button
                    type="submit"
                    className="btn btn-warning btn-lg px-4 fw-semibold"
                  >
                    {edit ? "Update" : "Add"}
                  </button>
                </form>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Tform;
