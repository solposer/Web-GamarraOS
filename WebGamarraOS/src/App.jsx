import { Link } from 'react-router-dom'   // 👈 añade esto
import videoAncho from './videoAncho.MOV';
import videoLargo from './videoLargo.MOV';
import './App.css'
function App() {

  return (
    <>
      <div className="parte-superior">
        <div className="descripcion">
          <div className="track-descripcion">
            <div>
              🏙️ Todo Gamarra en un solo lugar
            </div>
            <div>
              🤖 Busquedas con IA
            </div>
            <div>
              🚥 Rastrea tu pedido
            </div>
            <div>
              💸 Compra con confianza
            </div>
             <div>
              🏙️ Todo Gamarra en un solo lugar
            </div>
            <div>
              🤖 Busquedas con IA
            </div>
            <div>
              🚥 Rastrea tu pedido
            </div>
            <div>
              💸 Compra con confianza
            </div>
          </div>
        </div>

        <div className="contenedor-principal">
          <h1>GamarraOS</h1>
          
          <a href=""  target='_blank' className="a-inicio-sesion">
            Iniciar sesion / registrarse
          </a>

          <Link to="/gamarrinos" className="a-pagina-gamarrinos">
            Para gamarrinos
            <i className="bi bi-arrow-up-right"></i>
          </Link>

        </div>

        <video className="video-ancho" width="100%" height="auto" autoPlay muted loop playsInline>
          <source src={videoAncho} type="video/mp4" />
          Tu navegador no soporta la reproducción de videos.
        </video>

        <video className="video-largo" width="100%" height="auto" autoPlay muted loop playsInline>
          <source src={videoLargo} type="video/mp4" />
        </video>

      </div>
    </>
  )
}

export default App
