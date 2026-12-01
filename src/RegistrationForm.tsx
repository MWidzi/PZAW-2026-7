import { useState, type ChangeEvent } from "react";

interface FormInterface {
    name: string
    email: string
    phone: string
    ticketType: string
}
function RegistrationForm() {
    const [formData, setFormData] = useState<FormInterface>({
        name: "",
        email: "",
        phone: "",
        ticketType: "standard",
    });
    const [errors, setErrors] = useState({
        name: false,
        email: false,
        phone: false,
        ticketType: false,
    });

    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    function resetForm() {
        setFormData({
            name: "",
            email: "",
            phone: "",
            ticketType: "standard",
        })
    }

    function addErr(key: string) {
        console.log("wykonuje sie");
        setErrors(prev => ({
            ...prev,
            [key]: true
        }))
    }

    function validateEmail() {
        const email = formData.email;

        if (!email.includes("@")) {
            addErr("email");
            return;
        }

        if (!email.includes(".")) {
            addErr("email");
            return;
        }

        const name = email.split("@")
        const domain = name[1].split(".")

        if (name[0].length < 2 || domain[0].length < 2 || domain[1].length < 2) {
            addErr("email");
        }
    }

    function validatePhone() {

    }

    function validateRest() {

    }

    return (
        <>
            <div className="col-lg-4">
                <section className="card shadow-sm p-4">
                    <h2 className="h5 fw-bold mb-3">
                        Dodaj uczestnika
                    </h2>

                    <form onSubmit={(event) => {
                        event.preventDefault();
                        validateEmail();
                        console.log(errors.email)
                        if (errors.email || errors.name || errors.ticketType || errors.ticketType) {
                        } else {
                            resetForm();
                        }
                    }}>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="name">
                                Imię i nazwisko
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                className="form-control is-invalid"
                                placeholder="Jan Kowalski"
                                value={formData.name}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">
                                Podaj poprawne imię i nazwisko.
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="email">
                                Adres e-mail:
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="text"
                                className={errors.email ? "form-control is-invalid" : "form-control"}
                                placeholder="jan.kowalski@gmail.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                            {errors.email ?
                                < div className="invalid-feedback">
                                    Podaj poprawny email
                                </div> : null}
                        </div>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="phone">
                                Numer telefonu:
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                type="text"
                                className="form-control is-invalid"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                            <div className="invalid-feedback">
                                Podaj poprawny numer telefonu
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="ticket">
                                Rodzaj biletu:
                            </label>
                            <select
                                id="ticket"
                                name="ticketType"
                                className="form-control is-invalid"
                                value={formData.ticketType}
                                onChange={handleChange}
                            >
                                <option value="standard">Standard</option>
                                <option value="student">Student</option>
                                <option value="vip">VIP</option>
                                <option value="premium">Premium</option>
                                <option value="speaker">Speaker</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                        >
                            Dodaj uczestnika
                        </button>

                    </form>
                </section>
            </div >


        </>
    )
}

export default RegistrationForm;
