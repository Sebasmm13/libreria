import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { buscarProductos, getProductos } from '../services/api';
import { FiSearch, FiArrowLeft, FiBox, FiBookOpen } from 'react-icons/fi';
import './BuscadorPage.css';

export default function BuscadorPage() {
  const navigate = useNavigate();
  const [codigo, setCodigo] = useState('');
  const [resultados, setResultados] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  
  const [catalogo, setCatalogo] = useState([]);
  const [generoSeleccionado, setGeneroSeleccionado] = useState('Todos');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generos = ['Todos', 'Literatura Clásica', 'Ficción', 'Ciencias'];

  useEffect(() => {
    cargarCatalogo(generoSeleccionado);
  }, [generoSeleccionado]);

  const cargarCatalogo = async (genero) => {
    try {
      const res = await getProductos(genero);
      setCatalogo(res.data);
    } catch (err) {
      console.error('Error cargando catálogo', err);
    }
  };

  const handleBuscar = async (e) => {
    e.preventDefault();
    if (!codigo.trim()) {
      setResultados([]);
      setProductoSeleccionado(null);
      return;
    }

    setLoading(true);
    setError('');
    setProductoSeleccionado(null);

    try {
      const res = await buscarProductos(codigo.trim());
      setResultados(res.data);
      if (res.data.length === 0) {
        setError('No se encontraron productos con ese término.');
      }
    } catch (err) {
      setError('Error al buscar el producto.');
    } finally {
      setLoading(false);
    }
  };

  const seleccionarProducto = (prod) => {
    setProductoSeleccionado(prod);
    window.scrollTo(0, 0);
  };

  return (
    <div className="buscador-page page-enter">
      <div className="buscador-header">
        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
          <FiArrowLeft /> Regresar
        </button>
        <h2>Buscador y Catálogo</h2>
      </div>

      <div className="buscador-content">
        {/* Barra de Búsqueda */}
        <form className="buscador-form card" onSubmit={handleBuscar}>
          <p className="buscador-instruccion">
            Ingrese el código (ISBN) o título del producto para realizar una búsqueda específica.
          </p>
          <div className="buscador-input-group">
            <input
              type="text"
              placeholder="Código o título..."
              className="form-input"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={loading}>
              <FiSearch /> {loading ? 'Buscando...' : 'Buscar'}
            </button>
          </div>
          {error && <div className="alert-error mt-md">{error}</div>}
        </form>

        {/* Producto Seleccionado (Detalle) */}
        {productoSeleccionado && (
          <div className="producto-resultado card mt-lg slideUp">
            <div className="producto-resultado-header">
              <button className="btn btn-secondary btn-sm" onClick={() => setProductoSeleccionado(null)}>
                Volver a la lista
              </button>
            </div>
            <div className="producto-detalle-body">
              <div className="producto-icono">
                <FiBookOpen />
              </div>
              <div className="producto-info">
                <h3>{productoSeleccionado.titulo}</h3>
                <p className="producto-autor">Autor: {productoSeleccionado.autor}</p>
                <p className="producto-codigo">Código: {productoSeleccionado.codigo}</p>
                
                <div className="producto-detalles">
                  <div className="detalle-item">
                    <span className="detalle-label">Precio</span>
                    <span className="detalle-valor">S/. {productoSeleccionado.precio.toFixed(2)}</span>
                  </div>
                  <div className="detalle-item">
                    <span className="detalle-label">Género</span>
                    <span className="detalle-valor">{productoSeleccionado.genero}</span>
                  </div>
                  <div className="detalle-item">
                    <span className="detalle-label">Stock</span>
                    <span className="detalle-valor">
                      <span className={`badge ${productoSeleccionado.stock > 0 ? 'badge-success' : 'badge-danger'}`}>
                        {productoSeleccionado.stock} unidades
                      </span>
                    </span>
                  </div>
                </div>

                <div className="producto-descripcion mt-md">
                  <h4>Descripción</h4>
                  <p>{productoSeleccionado.descripcion}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Resultados de Búsqueda */}
        {!productoSeleccionado && resultados.length > 0 && (
          <div className="resultados-seccion mt-lg">
            <h3>Resultados de tu búsqueda ({resultados.length})</h3>
            <div className="catalogo-grid">
              {resultados.map(prod => (
                <div key={prod.id} className="producto-card card" onClick={() => seleccionarProducto(prod)}>
                  <div className="producto-card-icon"><FiBox /></div>
                  <div className="producto-card-info">
                    <h4>{prod.titulo}</h4>
                    <span className="producto-card-autor">{prod.autor}</span>
                    <span className="badge badge-info">{prod.genero}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Catálogo de Productos */}
        {!productoSeleccionado && resultados.length === 0 && (
          <div className="catalogo-seccion mt-lg">
            <h3>Nuestro Catálogo</h3>
            <div className="genero-filtros">
              {generos.map(g => (
                <button 
                  key={g} 
                  className={`btn-filtro ${generoSeleccionado === g ? 'active' : ''}`}
                  onClick={() => setGeneroSeleccionado(g)}
                >
                  {g}
                </button>
              ))}
            </div>

            {catalogo.length === 0 ? (
              <p className="no-data">No hay productos en esta categoría.</p>
            ) : (
              <div className="catalogo-grid">
                {catalogo.map(prod => (
                  <div key={prod.id} className="producto-card card" onClick={() => seleccionarProducto(prod)}>
                    <div className="producto-card-icon"><FiBookOpen /></div>
                    <div className="producto-card-info">
                      <h4>{prod.titulo}</h4>
                      <span className="producto-card-autor">{prod.autor}</span>
                      <div className="producto-card-footer">
                        <span className="badge badge-info">{prod.genero}</span>
                        <span className="producto-card-precio">S/. {prod.precio.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
