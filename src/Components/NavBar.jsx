import { Link } from "react-router-dom"



export default function Navbar() {
    return (
        <nav className="flex justify-between px-26">
            <div className="head font-semibold text-xl text-rose-700 p-2">🧑‍🎓Student Info</div>

            <div>
                <ul className="flex justify-end ">

                    <li className="font-semibold text-xl rounded-xl text-blue-900 p-2  hover:bg-sky-200 mx-2"><Link to="/">Home</Link></li>
                    <li className="font-semibold text-xl rounded-xl text-blue-900 p-2   hover:bg-sky-200 mx-2"><Link to="/StudentList">AddStudent</Link></li>
                    <li className="font-semibold text-xl rounded-xl text-blue-900 p-2   hover:bg-sky-200 mx-2"><Link to="/About">About</Link></li>
                </ul>
            </div>

        </nav>
    )
}
