//import { useState } from 'react';
import videoAncho from './videoAncho.MOV';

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
          <button className='boton-inicio-sesion'>Iniciar sesion / registrarme</button>
          <button className='boton-pagina-gamarrinos'>Para gamarrinos
            <i class="bi bi-arrow-up-right"></i>
          </button>
        </div>
        <video width="100%" height="auto" autoPlay muted loop playsInline>
          <source src={videoAncho} type="video/mp4" />
          Tu navegador no soporta la reproducción de videos.
        </video>
      </div>
    </>
  )
}

export default App
