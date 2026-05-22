export function Child({ parentData, sendToParent }) {
  return (
    <div className="container mt-4 p-4 border rounded">
      <h3 className="mb-3">Child Component</h3>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Type here in Child..."
        onChange={(e) => sendToParent(e.target.value)}
      />

      <p><strong>Parent says:</strong> {parentData}</p>
    </div>
  );
}

