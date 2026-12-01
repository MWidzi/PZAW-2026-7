import type { GuestInterface } from "./GuestInterface"

function GuestItem(props: GuestInterface) {
    const { name, email, phone, ticketType } = props;
    const [firstName, surname] = name.split(" ", 2);
    return (
        <>
            <article className="list-group-item px-0 py-3" >
                <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                        {firstName.charAt(0).toLocaleUpperCase() + surname.charAt(0).toLocaleUpperCase()}
                    </div>

                    <div className="flex-grow-1">
                        <div className="fw-semibold">
                            {name}
                        </div>
                        <div className="small text-secondary">
                            {email}
                        </div>
                        <div className="small text-secondary">
                            {phone}
                        </div>
                    </div>

                    <div className="text-end">
                        <span className="badge bg-primary">
                            {ticketType}
                        </span>
                        <div className="mt-2">
                            <button
                                className="btn btn-sm btn-outline-danger"
                                type="button"
                            >
                                Usuń
                            </button>
                        </div>
                    </div>
                </div>
            </article >
        </>
    )
}

export default GuestItem
