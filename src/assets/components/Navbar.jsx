import { Link, NavLink } from "react-router-dom"

function Navbar() {

    return (
        <><nav className="navbar navbar-expand-lg bg-body-secondary w-100">
            <div className="w-40 container-fluid">
                <a className="navbar-brand" href="#">Navbar</a>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            {/* Link from react-router */}
                            <NavLink to="/">Home PAge</NavLink>
                            <a className="nav-link active" aria-current="page" href="/">Home Page</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/products">Products</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/whoarewe">Who are we?</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav >

        </>
    )
}

export default Navbar