import  './Contacto.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Contacto({nombre, msj, img, accion}){
    //let nombre = "Impo"
    //props.nombre
    const navegate = useNavigate()

    let style = {
        titulo: {
            backgroundColor: 'red',
        }
    }

    let [contador, setContador] = useState(0)

    function archivar(){
        setContador(contador+1) 
        // contador += 1 
        // contador++
        console.log("Este mensaje a sido archivado "+ contador )
        navegate('/conversacion/nico')
    }

    // let archi = ()=>{
    //     console.log("Este mensaje lo guarde")
    // }

    return(
        <div className='contenedor-contacto' onClick={archivar}>
            <img src={img} style={{
                borderRadius: contador>2 ? 1 : 10,
                width: 100
            }}></img>
            <div>
                <h5 style={style.titulo}>{nombre}</h5>
                <h6>{msj}</h6> 
            </div>
            <button onClick={archivar}>Abrir</button>
            <h3>{contador}</h3>
        </div>
    )
}

export default Contacto