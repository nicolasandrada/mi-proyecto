import { Link } from "react-router-dom"

function Menu(){
    return (
        <nav>
            <Link to='/'>Inicio</Link>
            <Link to='/error'>Esto es error </Link>
        </nav>
    )
}


export default Menu
