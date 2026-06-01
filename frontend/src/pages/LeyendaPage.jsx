import { FiBookOpen, FiGlobe, FiHeart } from 'react-icons/fi';
import './LeyendaPage.css';

export default function LeyendaPage() {
  return (
    <div className="leyenda-page page-enter">
      <div className="leyenda-hero">
        <div className="leyenda-hero-content">
          <h2>Nuestra Historia</h2>
          <p>Más que una tienda, un puente hacia el conocimiento.</p>
        </div>
      </div>

      <div className="leyenda-content-wrapper">
        <div className="leyenda-card card">
          <div className="leyenda-icon-top">
            <FiBookOpen />
          </div>
          <h3>El Comienzo del Sueño</h3>
          <p className="leyenda-texto-principal">
            Esta tienda se creó con el objetivo fundamental de fundar un sitio donde 
            se pueda comprar libros a un precio accesible y que pueda llegar a todos 
            los rincones del país. Creemos firmemente que el conocimiento no debería ser 
            un privilegio, sino un derecho universal.
          </p>
          <p className="leyenda-texto-secundario">
            Todo comenzó cuando un grupo de estudiantes y profesores de la Universidad Nacional 
            Federico Villarreal notó lo difícil que era conseguir textos académicos y clásicos 
            literarios sin gastar una fortuna. La frustración de ver mentes brillantes 
            frenadas por barreras económicas encendió la chispa de lo que hoy es nuestra 
            Librería en Línea.
          </p>

          <div className="leyenda-valores">
            <div className="valor-item">
              <FiGlobe className="valor-icon text-blue" />
              <h4>Alcance Global</h4>
              <p>Llevamos la cultura a donde quiera que estés, rompiendo fronteras físicas.</p>
            </div>
            <div className="valor-item">
              <FiHeart className="valor-icon text-red" />
              <h4>Pasión por Leer</h4>
              <p>Cada libro en nuestro catálogo ha sido seleccionado con amor y dedicación.</p>
            </div>
          </div>
          
          <div className="leyenda-cita">
            "Un libro abierto es un cerebro que habla; cerrado, un amigo que espera; olvidado, un alma que perdona; destruido, un corazón que llora."
            <span>– Proverbio Hindú</span>
          </div>
        </div>
      </div>
    </div>
  );
}
