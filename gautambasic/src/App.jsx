import Student from "./Stu";

function App() {
    let fonts = { fontSize: "50px" };

    return (
        <>
            <h1>this is a file</h1>
            <h2 style={{ color: "red" }}>this is a file</h2>
            <h2 style={fonts}>this is a file 2</h2>
            <Student />
        </>
    );
}

export default App;
