import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { useState } from 'react';

const Home = () => {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <header className="min-vh-100 d-flex align-items-center position-relative overflow-hidden"
              style={{
                background: 'linear-gradient(rgba(18,18,18,0.85), rgba(18,18,18,0.9)), url("/images/hero-nails.jpg") center/cover no-repeat',
                color: '#fff'
              }}>
        <div className="container position-relative z-3">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h1 className="display-1 fw-bold mb-3" style={{ letterSpacing: '-2px' }}>
                ANA'S <span style={{ color: '#FF4DA6' }}>CUSTOM NAILS</span>
              </h1>
              <p className="lead fs-3 mb-5">Uñas personalizadas • Rosa chicle & Negro • Diseños únicos</p>
              
              <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
                <a href="#ruleta-teaser" className="btn btn-lg px-5 py-3 fw-bold" 
                   style={{ backgroundColor: '#FF4DA6', color: '#fff', borderRadius: '50px' }}>
                  <i className="bi bi-sparkles me-2"></i> GIRAR LA RULETA
                </a>
                <a href="#galeria-teaser" className="btn btn-lg px-5 py-3 border border-white text-white fw-bold" 
                   style={{ borderRadius: '50px' }}>
                  Ver mis creaciones
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* SECCIÓN "¿INDECISA?" + TEASER RULETA */}
      <section id="ruleta-teaser" className="py-5" style={{ backgroundColor: '#121212' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="display-5 fw-bold text-white mb-4">¿No sabes qué diseño elegir?</h2>
              <p className="lead text-white-50">Gira la ruleta y deja que la suerte elija por ti. ¡Es súper divertido en la tablet de la tienda!</p>
              <a href="/ruleta" className="btn btn-outline-light btn-lg mt-3">
                <i className="bi bi-arrow-right-circle me-2"></i> Probar la Ruleta Mágica
              </a>
            </div>
            <div className="col-lg-6 text-center">
              <img src="/images/ruleta-preview.png" alt="Ruleta" className="img-fluid rounded-4 shadow" 
                   style={{ border: '12px solid #FF4DA6', maxHeight: '380px' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ÚLTIMAS CREACIONES */}
      <section className="py-5 bg-white">
        <div className="container">
          <h2 className="text-center display-5 fw-bold mb-5" style={{ color: '#121212' }}>Últimas creaciones</h2>
          <div className="row g-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="col-md-6 col-lg-3">
                <div className="card border-0 shadow-sm h-100">
                  <img src={`/images/nail${i}.jpg`} className="card-img-top" style={{ height: '260px', objectFit: 'cover' }} alt="" />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">Diseño {i}</h5>
                    <small className="text-muted">Rosa chicle • Negro • Premium</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <a href="/galeria" className="btn btn-dark btn-lg px-5">Ver toda la galería →</a>
          </div>
        </div>
      </section>

      {/* SOBRE MÍ (integrado aquí) */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <img src="/images/ana-profile.jpg" alt="Ana" className="img-fluid rounded-4 shadow-lg" 
                   style={{ border: '10px solid #FF4DA6' }} />
            </div>
            <div className="col-lg-7">
              <h2 className="display-5 fw-bold mb-4">Hola, soy Ana</h2>
              <p className="lead">Llevo más de 6 años creando uñas que cuentan tu personalidad. Me apasiona combinar el rosa chicle con el negro para darte un look elegante y potente.</p>
              <p>En mi estudio cada manicura es única. Uso solo productos premium y siempre busco que te vayas enamorada de tu diseño.</p>
              
              {/* Certificados */}
              <div className="mt-5">
                <h5 className="fw-bold mb-3">Certificados y formación</h5>
                <div className="d-flex flex-wrap gap-3">
                  <div className="badge bg-dark text-white px-4 py-3 fs-6">Técnica Gel Avanzada</div>
                  <div className="badge bg-dark text-white px-4 py-3 fs-6">Nail Art 3D & Chrome</div>
                  <div className="badge bg-dark text-white px-4 py-3 fs-6">Acrílico Profesional</div>
                  <div className="badge bg-dark text-white px-4 py-3 fs-6">Higiene y Esterilización</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO RÁPIDO (integrado en Home) */}
      <section className="py-5 text-white" style={{ backgroundColor: '#121212' }}>
        <div className="container text-center">
          <h2 className="display-5 fw-bold mb-4">¿Quieres tu cita?</h2>
          <p className="lead mb-5">Escríbeme por WhatsApp y en menos de 1 hora te confirmo hora y diseño</p>
          
          <a href="https://wa.me/XXXXXXXXX" target="_blank" rel="noopener noreferrer"
             className="btn btn-lg px-5 py-3 fw-bold" 
             style={{ backgroundColor: '#FF4DA6', color: '#fff', borderRadius: '50px' }}>
            <i className="bi bi-whatsapp me-2"></i> +34 XXX XXX XXX
          </a>
          
          <p className="mt-5 text-white-50">O rellena el formulario rápido ↓</p>
          
          {/* Formulario pequeño Netlify */}
          <form name="contacto-home" method="POST" data-netlify="true" className="mt-4 mx-auto" style={{ maxWidth: '500px' }}>
            <input type="hidden" name="form-name" value="contacto-home" />
            <div className="input-group mb-3">
              <input type="text" name="nombre" className="form-control" placeholder="Tu nombre" required />
            </div>
            <div className="input-group mb-3">
              <input type="tel" name="telefono" className="form-control" placeholder="WhatsApp" required />
            </div>
            <button type="submit" className="btn w-100 py-3" style={{ backgroundColor: '#FF4DA6', color: '#fff' }}>
              Enviar mensaje
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;