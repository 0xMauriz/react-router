import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"

function GeneralLayout() {

    return (
        <>
            {/* header - navigazione sito / webapp */}
            <Navbar />
            {/* content singoile pagine */}
            <main>
                <Outlet />
            </main>

            <footer>
                footer copy here
            </footer>
        </>
    )

}

export default GeneralLayout