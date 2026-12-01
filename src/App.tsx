import 'bootstrap/dist/css/bootstrap.min.css'
import type { GuestInterface } from './GuestInterface';
import './App.css'
import GuestItem from './GuestItem';
import RegistrationForm from './RegistrationForm';

const initialGuests: Array<GuestInterface> = [
    {
        id: 1,
        name: "Anna Kowalska",
        email: "anna@example.com",
        phone: "+48501123456",
        ticketType: "standard",
    },
    {
        id: 2,
        name: "Jan Nowak",
        email: "jan@example.com",
        phone: "+48602123456",
        ticketType: "vip",
    },
    {
        id: 3,
        name: "Maria Wiśniewska",
        email: "maria@example.com",
        phone: "+48603123456",
        ticketType: "student",
    },
];

function App() {
    const guests = initialGuests.map((guest) => {
        return <GuestItem key={guest.id} {...guest} />
    })

    return (
        <>
            {/* <!-- NAVBAR --> */}
            <nav className="navbar navbar-dark bg-dark mb-4">
                <div className="container">
                    <span className="navbar-brand fw-bold">
                        Event Guest Manager
                    </span>
                    <span id="authorName" className="text-white-50">
                        NAZWISKO IMIĘ
                    </span>
                </div>
            </nav>

            <main className="container pb-5">
                {/* <!-- HEADER --> */}
                <div className="mb-4">
                    <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
                    <p className="text-secondary">
                        Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
                    </p>
                </div>


                {/* <!-- STATISTICS --> */}
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <div className="card shadow-sm p-3">
                            <div className="text-secondary small">
                                Zarejestrowani uczestnicy
                            </div>
                            <div className="display-6 fw-bold">
                                3 <span className="fs-6 text-secondary">/ 10</span>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm p-3">
                            <div className="text-secondary small">
                                Wolne miejsca
                            </div>
                            <div className="display-6 fw-bold text-success">
                                7
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm p-3">
                            <div className="text-secondary small">
                                Dostępność wydarzenia
                            </div>
                            <div className="mt-2">
                                <span className="badge bg-success fs-6">
                                    Rejestracja otwarta
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    <RegistrationForm />
                    {/* <!-- GUEST LIST --> */}
                    <div className="col-lg-8">

                        <section className="card shadow-sm p-4">

                            <div className="d-flex justify-content-between
                            align-items-center mb-3">

                                <h2 className="h5 fw-bold mb-0">
                                    Lista uczestników
                                </h2>

                                <span className="badge bg-primary">
                                    3 uczestników
                                </span>

                            </div>


                            {/* <!-- SEARCH AND FILTER --> */}
                            {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


                            {guests.length > 0 ?
                                <div className="list-group list-group-flush">
                                    {guests}
                                </div> :
                                <div className="text-center text-secondary py-4 d-none">
                                    Brak uczestników spełniających kryteria wyszukiwania.
                                </div>}

                        </section>

                    </div>

                </div>


                {/* <!-- FOOTER --> */}
                <footer className="text-center text-secondary small mt-5">
                    Event Guest Manager &copy; 2026
                </footer>

            </main>
        </>
    )
}

export default App
