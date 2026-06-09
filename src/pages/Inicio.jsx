import Contacto from '../components/Contacto'


function Inicio({m, sm}) {

  

  // useEffect(()=>{
  //   fetch("http://localhost:3000/contactos")
  //   .then( (resp)=> resp.json() )
  //   .then( (data)=>
  //     setMensajes( data ) 
  //     // console.log(data)
  //   )
  //   .catch( (e) => 
  //     console.log(e)
  //   )
  // },[])

  

  let mensaje = {
      nombre:"Yo",
      msj:"never gona gip yu op",
      img: "/yo.jpeg",
  }

  function archivar(){
    console.log("hace algo")
  }


  return (
    <>
      <h1 className='titulos'>
      Hola a todos
      </h1>
      <h1> Chau </h1>
      <Contacto {...mensaje} accion={archivar}></Contacto>
      <Contacto nombre={mensaje.nombre} msj="never gona let yu dawn" img="/2.webp"></Contacto>
      

      <h1>Estos estan iterados</h1>
      {
        m.map( (elemento, indice) => 
              <Contacto key={indice} {...elemento}/>
        )
      }
      <button onClick={()=>{
        sm([...m, {nombre:"Pepe"}])
      }}>Agregar</button>
    </>
    
  )
}

export default Inicio
