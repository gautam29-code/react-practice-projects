import { useState } from "react";

function Reg() {
    let [details, setdetails] = useState({
        name: "",
        email: "",
        pass: "",
        phno: "",
        city: "",
        text: "",
        check: false

    })
    let { name, email, pass, phno, city, text, check } = details

    function detailsupdate(event) {
        setdetails((prev) => {
            return {
                ...prev,
                [event.target.name]: event.target.value
            }

        })
    }

    function chechedbox(event) {
        setdetails((prev) => {
            return {
                ...prev,
                [event.target.name]: event.target.checked
            }

        })
    }


    function handlesubmit(event) {
        event.preventDefault();
        console.log(details)
        localStorage.setItem("details", JSON.stringify(details))
        setdetails({
            name: "",
            email: "",
            pass: "",
            phno: "",
            city: "",
            text: "",
            check: "false"

        })


    }
    return (
        <>
            <pre>{JSON.stringify(details)}</pre>
            <section className="container-fluid mt-4">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-3 m-auto">
                            <div className="card shadow rounded-4">
                                <div className="card-body p-4">

                                    <h4 className="text-center mb-4 text-primary">
                                        Registration Form
                                    </h4>

                                    <form onSubmit={handlesubmit}>
                                        <input
                                            type="text"
                                            className="form-control mb-3"
                                            placeholder="Enter your name"
                                            name="name"
                                            value={name}
                                            onChange={detailsupdate}
                                        />


                                        <input
                                            type="email"
                                            className="form-control mb-3"
                                            placeholder="Enter your email"
                                            name="email"
                                            value={email}
                                            onChange={detailsupdate}
                                        />

                                        <input
                                            type="password"
                                            className="form-control mb-3"
                                            placeholder="Enter your password"
                                            name="pass"
                                            value={pass}
                                            onChange={detailsupdate}
                                        />

                                        <input
                                            type="number"
                                            className="form-control mb-3"
                                            placeholder="Enter your number"
                                            name="phno"
                                            value={phno}
                                            onChange={detailsupdate}
                                        />

                                        <select className="form-select mb-3" name="city" value={city} onChange={detailsupdate}>
                                            <option>Select City</option>
                                            <option>Bhubaneswar</option>
                                            <option>Cuttack</option>
                                            <option>Puri</option>
                                            <option>Rourkela</option>
                                        </select>


                                        <textarea
                                            className="form-control mb-3"
                                            rows="3"
                                            placeholder="Enter your address"
                                            name="text"
                                            value={text}
                                            onChange={detailsupdate}
                                        ></textarea>


                                        <div className="form-check mb-3">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                id="agree"
                                                name="check"
                                                checked={check}
                                                onChange={chechedbox}
                                            />
                                            <label
                                                className="form-check-label"
                                                htmlFor="agree"
                                            >
                                                I agree to the terms & conditions
                                            </label>
                                        </div>

                                        <button className="btn btn-primary w-100">
                                            Register
                                        </button>
                                    </form>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Reg;

