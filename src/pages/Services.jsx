import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const Servicios = () => {
  const servicios = [
    {
      titulo: "Manicura Básica",
      duracion: "45 min",
      precio: "18€",
      descripcion: "Limpieza profunda, corte, limado y esmaltado clásico. Perfecta para mantener tus uñas sanas y cuidadas.",
      incluye: ["Limpieza profesional", "Corte y limado", "Esmaltado tradicional", "Aceite de cutículas"]
    },
    {
      titulo: "Semipermanente",
      duracion: "60 min",
      precio: "28€",
      descripcion: "Color intenso y brillo duradero hasta 3-4 semanas. Ideal para quien busca duración sin complicaciones.",
      incluye: ["Preparación de la uña", "Base + color semipermanente", "Top coat brillante", "Aceite nutritivo"]
    },
    {
      titulo: "Gel o Acrílico",
      duracion: "90 min",
      precio: "45€",
      descripcion: "Uñas más largas y resistentes. Perfecto para diseños complejos y mayor durabilidad.",
      incluye: ["Refuerzo en gel", "Extensión si deseas", "Diseño básico incluido", "Acabado premium"]
    },
    {
      titulo: "Nail Art Personalizado",
      duracion: "75-120 min",
      precio: "Desde 35€",
      descripcion: "Diseños únicos según tu estilo. Puedes elegir manualmente o usar la ruleta mágica.",
      incluye: ["Diseño exclusivo", "Técnica a elegir", "Detalles especiales (3D, chrome...)", "Foto del resultado"]
    },
    {
      titulo: "Combo Manos + Pies",
      duracion: "120 min",
      precio: "65€",
      descripcion: "Tratamiento completo para manos y pies con el mismo diseño o coordinado.",
      incluye: ["Manicura completa", "Pedicura completa", "Diseño coordinado", "Masaje relajante"]
    }
  ];

  return (
    <>
      <Navbar />

      {/* Hero Servicios */}
      <header className="py-5 text-white text-center d-flex justify-content-center align-items-center" style={{ backgroundColor: '#121212', height: '500px'}}>
        <div className="container py-5">
          <h1 className="display-4 fw-bold mb-3">
            Nuestros <span style={{ color: '#f694ab' }}>Servicios</span>
          </h1>
          <p className="lead mx-auto" style={{ maxWidth: '700px' }}>
            Desde la manicura más sencilla hasta creaciones únicas de nail art. Todo hecho con cariño y materiales premium.
          </p>
        </div>
      </header>

      {/* Lista de Servicios */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row g-4">
            {servicios.map((servicio, index) => (
              <div key={index} className="col-lg-6">
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                  {/* Cabecera con color */}
                  <div className="p-4 text-white" style={{ 
                    background: 'linear-gradient(135deg, #f694ab, #c0266f)' 
                  }}>
                    <div className="d-flex justify-content-between align-items-center">
                      <h3 className="fw-bold mb-0">{servicio.titulo}</h3>
                      <div className="text-end">
                        <span className="bg-white text-dark px-3 py-1 rounded-pill fw-bold fs-5">
                          {servicio.precio}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 d-flex align-items-center gap-2">
                      <i className="bi bi-clock"></i>
                      <span>{servicio.duracion}</span>
                    </div>
                  </div>

                  <div className="card-body p-4">
                    <p className="text-muted">{servicio.descripcion}</p>

                    <h6 className="mt-4 mb-3 fw-semibold" style={{ color: '#f694ab' }}>
                      ¿Qué incluye?
                    </h6>
                    <ul className="list-unstyled">
                      {servicio.incluye.map((item, i) => (
                        <li key={i} className="d-flex align-items-center gap-3 mb-2">
                          <i className="bi bi-check-circle-fill text-success"></i>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="card-footer bg-white border-0 p-4">
                    <a 
                      href={`https://wa.me/XXXXXXXXX?text=Hola Ana, me interesa el servicio de ${encodeURIComponent(servicio.titulo)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn w-100 py-3 fw-bold"
                      style={{ 
                        backgroundColor: '#121212', 
                        color: '#fff',
                        borderRadius: '50px'
                      }}
                    >
                      Reservar por WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección ¿Por qué elegirnos? */}
      <section className="py-5" style={{ backgroundColor: '#121212', color: '#fff' }}>
        <div className="container">
          <div className="row text-center">
            <div className="col-lg-8 mx-auto">
              <h2 className="display-5 fw-bold mb-4" style={{ color: '#f694ab' }}>
                ¿Por qué elegir Ana's Custom Nails?
              </h2>
              <p className="lead mb-5">Calidad, higiene y atención personalizada en cada visita</p>
            </div>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="mb-3">
                <i className="bi bi-star-fill text-warning" style={{ fontSize: '2.8rem' }}></i>
              </div>
              <h5>Materiales Premium</h5>
              <p className="text-white-50">Solo utilizo productos profesionales que cuidan tus uñas.</p>
            </div>
            <div className="col-md-4">
              <div className="mb-3">
                <i className="bi bi-shield-check text-success" style={{ fontSize: '2.8rem' }}></i>
              </div>
              <h5>Higiene Impecable</h5>
              <p className="text-white-50">Esterilización profesional y material desechable cuando es necesario.</p>
            </div>
            <div className="col-md-4">
              <div className="mb-3">
                <i className="bi bi-heart-fill" style={{ color: '#f694ab', fontSize: '2.8rem' }}></i>
              </div>
              <h5>Atención Personalizada</h5>
              <p className="text-white-50">Cada diseño es creado pensando en ti y en tu estilo.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Servicios;