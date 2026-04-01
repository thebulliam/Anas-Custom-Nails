const Footer = () => {
  return (
    <footer className="py-5 text-white" style={{ backgroundColor: '#0a0a0a' }}>
      <div className="container">
        <div className="row gy-5">
          {/* Columna 1 - Logo e info */}
          <div className="col-lg-5">
            <h4 className="fw-bold fs-3 mb-3">
              Ana's <span style={{ color: '#FF4DA6' }}>Custom Nails</span>
            </h4>
            <p className="text-white-50">
              Uñas personalizadas con estilo y actitud.<br />
              Diseños únicos en rosa chicle y negro.
            </p>
          </div>

          {/* Columna 2 - Enlaces rápidos */}
          <div className="col-lg-3">
            <h5 className="fw-semibold mb-3">Enlaces</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/" className="text-white-50 text-decoration-none">Inicio</a></li>
              <li className="mb-2"><a href="/servicios" className="text-white-50 text-decoration-none">Servicios</a></li>
              <li className="mb-2"><a href="/galeria" className="text-white-50 text-decoration-none">Galería</a></li>
              <li className="mb-2"><a href="/ruleta" className="text-white-50 text-decoration-none">Ruleta Mágica</a></li>
            </ul>
          </div>

          {/* Columna 3 - Contacto */}
          <div className="col-lg-4">
            <h5 className="fw-semibold mb-3">Contacto</h5>
            
            <div className="d-flex align-items-center gap-3 mb-3">
              <i className="bi bi-whatsapp fs-4" style={{ color: '#FF4DA6' }}></i>
              <div>
                <a 
                  href="https://wa.me/XXXXXXXXX" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white text-decoration-none fs-5 fw-medium"
                >
                  +34 XXX XXX XXX
                </a>
                <p className="small text-white-50 mb-0">Respuesta rápida</p>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3 mb-3">
              <i className="bi bi-instagram fs-4" style={{ color: '#FF4DA6' }}></i>
              <a 
                href="https://instagram.com/anas_custom_nails" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white text-decoration-none"
              >
                @anas_custom_nails
              </a>
            </div>

            <div className="d-flex align-items-center gap-3">
              <i className="bi bi-geo-alt fs-4" style={{ color: '#FF4DA6' }}></i>
              <span className="text-white-50">Tu dirección completa aquí</span>
            </div>
          </div>
        </div>

        {/* Línea separadora */}
        <hr className="my-5 border-secondary" />

        <div className="text-center text-white-50 small">
          © 2026 Ana's Custom Nails • Hecho con ❤️ para clientas increíbles
        </div>
      </div>
    </footer>
  );
};

export default Footer;