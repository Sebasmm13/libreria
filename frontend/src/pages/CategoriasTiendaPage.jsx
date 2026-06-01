import { FiBook, FiCpu, FiFeather, FiActivity } from 'react-icons/fi';
import './CategoriasTiendaPage.css';

const categoriasTienda = [
  {
    id: 1,
    nombre: 'Ficción',
    icono: <FiFeather />,
    intro: 'Explora mundos imaginarios y narrativas fascinantes que te atraparán desde la primera página.',
    datoCurioso: 'El libro de ficción más vendido de la historia es "Historia de dos ciudades" de Charles Dickens.',
    color: '#8b5cf6'
  },
  {
    id: 2,
    nombre: 'Ciencias',
    icono: <FiActivity />,
    intro: 'Descubre los secretos del universo, desde las leyes de la física hasta los misterios de la biología.',
    datoCurioso: 'Isaac Newton escribió "Principia Mathematica" durante una cuarentena por la peste bubónica.',
    color: '#3b82f6'
  },
  {
    id: 3,
    nombre: 'Literatura Clásica',
    icono: <FiBook />,
    intro: 'Obras maestras atemporales que han definido la literatura y la cultura a través de los siglos.',
    datoCurioso: 'El "Quijote" de Miguel de Cervantes es considerado la primera novela moderna de la historia.',
    color: '#f59e0b'
  },
  {
    id: 4,
    nombre: 'Tecnología',
    icono: <FiCpu />,
    intro: 'Mantente al día con los últimos avances en computación, inteligencia artificial y programación.',
    datoCurioso: 'El primer lenguaje de programación fue creado por una mujer, Ada Lovelace, en el siglo XIX.',
    color: '#10b981'
  }
];

export default function CategoriasTiendaPage() {
  return (
    <div className="categorias-tienda-page page-enter">
      <div className="categorias-header">
        <h2>Categorías Destacadas</h2>
        <p>Descubre nuestra selección cuidadosamente curada para ti.</p>
      </div>

      <div className="categorias-grid">
        {categoriasTienda.map((cat) => (
          <div key={cat.id} className="categoria-card card">
            <div 
              className="categoria-icon-wrapper"
              style={{ backgroundColor: `${cat.color}15`, color: cat.color }}
            >
              {cat.icono}
            </div>
            <h3 className="categoria-nombre">{cat.nombre}</h3>
            <p className="categoria-intro">{cat.intro}</p>
            
            <div className="categoria-dato">
              <span className="dato-badge" style={{ backgroundColor: cat.color }}>
                Dato Curioso
              </span>
              <p>{cat.datoCurioso}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
