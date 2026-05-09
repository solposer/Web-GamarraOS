import './App.css';
import './index.css';
import './MainGamarrinos.css';
import { Link } from 'react-router-dom' ;
function MainGamarrinos() {

    return (
        <>
            <div className="contenedor-principal">
                <Link to="/" className='a-pagina-principal'>
                    <h1>
                    GamarraOS
                    </h1>
                </Link>
                <a href="" target='_blank' className="a-inicio-sesion">
                    Iniciar sesion / registrarse
                </a>
            </div>
            <div className='contenedor-banners'>
                <p className='banner-principal'>Tu negocio merece llegar a <span> más clientes</span> sin que tengas que estar presente todo el tiempo</p>
                <p className="banner-secundario">Unete a la red de compradores, diseñadores, proveedores, fabricantes  y vendedores de Gamarra</p>
            <a href="" target='_blank' className="a-unirme">
                    Unirme
                </a>
            </div>
            <video>

            </video>
            <div className="contenedor-beneficios">
                <div className='contenedor-beneficio'>
                    <div className="titulo-descripcion">📋 Cotizaciones automáticas</div>
                    <div>Responde solicitudes de precio al instante sin que tú o tu equipo
                        tengan que estar pegados al teléfono
                    </div>
                </div>
                <div className='contenedor-beneficio'>
                    <div className="titulo-descripcion">📦 Control de inventario</div>
                    <div>Sabe exactamente qué tienes en stock, evita errores en pedidos y
                        nunca más vendas lo que no tienes.</div>
                </div>
                <div className='contenedor-beneficio'>
                    <div className="titulo-descripcion">🤖 Agentes de IA</div>
                    <div>Un asistente inteligente que atiende consultas,
                        filtra clientes serios y te avisa cuando hay una oportunidad de venta.
                    </div>
                </div>
                <div className='contenedor-beneficio'>
                    <div className="titulo-descripcion">💚 Sin costos de entrada</div>
                    Registrate gratis. Cobramos solo cuando generamos ventas efectivas para tu empresa.
                </div>
                <div className='contenedor-beneficio'>
                    <div className="titulo-descripcion">📊 Dashboards interactivos</div>
                   Visualiza las metricas de tu negocio, ventas, metas, satisfaccion del cliente, etc.
                </div>
            </div>
        </>
    )
}
export default MainGamarrinos;