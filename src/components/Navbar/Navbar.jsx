import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg fixed-top" style={{ 
      backgroundColor: '#121212',
      borderBottom: '3px solid #FF4DA6'
    }}>
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center" to="/">
          <span style={{ color: '#FF4DA6' }}>Ana's</span>
          <span className="ms-1 text-white">Custom Nails</span>
        </Link>

        {/* Botón hamburguesa */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menú */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-1">
            <li className="nav-item">
              <Link 
                className={`nav-link px-3 ${location.pathname === '/' ? 'active text-pink' : 'text-white'}`} 
                to="/"
              >
                Inicio
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link px-3 ${location.pathname === '/servicios' ? 'active text-pink' : 'text-white'}`} 
                to="/servicios"
              >
                Servicios
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link px-3 ${location.pathname === '/galeria' ? 'active text-pink' : 'text-white'}`} 
                to="/galeria"
              >
                Galería
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                className={`nav-link px-3 ${location.pathname === '/ruleta' ? 'active text-pink' : 'text-white'}`} 
                to="/ruleta"
              >
                Ruleta Mágica
              </Link>
            </li>

            {/* Botón destacado */}
            <li className="nav-item ms-3">
              <Link 
                to="/ruleta" 
                className="btn btn-pink px-4 py-2 fw-semibold d-flex align-items-center gap-2"
              >
                <i className="bi bi-sparkles"></i>
                Girar Ruleta
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;