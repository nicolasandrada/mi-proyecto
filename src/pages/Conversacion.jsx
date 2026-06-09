import { useParams } from "react-router-dom"

function Conversacion(){
    let { nombre } = useParams()

    return(
        <h1>Esta es la conversacion de {nombre}</h1>
    )
}

export default Conversacion