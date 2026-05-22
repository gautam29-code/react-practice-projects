
function Todolist({ task, onDelete, onToggle, onedit }) {
  return (
    <>
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-4 mx-auto">
            <ul className="list-group">
              {task.map((item) => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div className="form-check d-flex align-items-center gap-2">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={item.ischecked}
                      onChange={() => onToggle(item.id)}
                    />
                    {item.task}
                  </div>

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => onedit(item.id)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(item.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default Todolist;
