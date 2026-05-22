import { useState } from "react";

function Login() {
    const [urn, seturn] = useState("");
    const [pass, setpass] = useState("");

    function handleChange(event) {
        seturn(event.target.value);
    }

    function handlePass(event) {
        setpass(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        let l = { urn, pass };
        console.log(l);
        seturn("")
        setpass("")
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <section className="container mt-4">
                    <div className="row">
                        <div className="col-3 m-auto">
                            <div className="card">
                                <div className="card-body text-center">
                                    <h1 className="bg-warning">login form</h1>

                                    <input
                                        type="text"
                                        className="form-control bg-primary text-white mb-2"
                                        placeholder="Enter your name"
                                        value={urn}
                                        onChange={handleChange}
                                    />

                                    <input
                                        type="password"
                                        className="form-control bg-primary text-white mb-2"
                                        placeholder="Enter your password"
                                        value={pass}
                                        onChange={handlePass}
                                    />

                                    <input type="submit" className="btn btn-primary" />

                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </form>
        </>
    );
}

export default Login;
