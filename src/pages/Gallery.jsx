import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Galeria = () => {
  const [currentDesign, setCurrentDesign] = useState(0);

  const nailDesigns = [
    {
      id: 1,
      name: "Rosa Chicle Chrome",
      description: "Efecto espejo intenso en rosa chicle",
      designImg: "/images/designs/design1.png",
      fullImg: "/images/nails/nail1.jpg"
    },
    {
      id: 2,
      name: "Negro Mate con Líneas Doradas",
      description: "Estilo minimalista y elegante",
      designImg: "/images/designs/design2.png",
      fullImg: "/images/nails/nail2.jpg"
    },
    {
      id: 3,
      name: "Floral Rosa y Negro",
      description: "Diseño romántico con flores delicadas",
      designImg: "/images/designs/design3.png",
      fullImg: "/images/nails/nail3.jpg"
    },
    {
      id: 4,
      name: "Chrome Plateado con Negro",
      description: "Brillo metálico moderno",
      designImg: "/images/designs/design4.png",
      fullImg: "/images/nails/nail4.jpg"
    },
    {
      id: 5,
      name: "Corazones 3D Rosa",
      description: "Diseño juguetón y volumétrico",
      designImg: "/images/designs/design5.png",
      fullImg: "/images/nails/nail5.jpg"
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Galería */}
      <header className="py-5 text-white text-center" style={{ backgroundColor: '#121212', paddingTop: '100px' }}>
        <div className="container py-5">
          <h1 className="display-4 fw-bold mb-3">
            Galería de <span style={{ color: '#FF4DA6' }}>Creaciones</span>
          </h1>
          <p className="lead">Descubre mis trabajos y prueba cómo quedarían en una uña real</p>
        </div>
      </header>

      {/* Probador Virtual - Slider de la uña */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3" style={{ color: '#121212' }}>
              Prueba los diseños en una uña real
            </h2>
            <p className="lead text-muted">Desliza para ver cómo queda cada diseño</p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                
                {/* Área de visualización de la uña */}
                <div className="position-relative bg-white py-5 text-center" style={{ minHeight: '480px' }}>
                  <div className="position-relative mx-auto" style={{ width: '300px', height: '420px' }}>
                    {/* Uña base */}
                    <img 
                      src="/images/base-nail.png" 
                      alt="Uña base" 
                      className="position-absolute img-fluid"
                      style={{ zIndex: 1, filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.2))' }}
                    />
                    
                    {/* Diseño superpuesto */}
                    <img 
                      key={nailDesigns[currentDesign].id}
                      src={nailDesigns[currentDesign].designImg}
                      alt={nailDesigns[currentDesign].name}
                      className="position-absolute img-fluid"
                      style={{
                        zIndex: 2,
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -52%)',
                        transition: 'all 0.4s ease'
                      }}
                    />
                  </div>

                  <div className="mt-4">
                    <h4 style={{ color: '#FF4DA6' }}>{nailDesigns[currentDesign].name}</h4>
                    <p className="text-muted">{nailDesigns[currentDesign].description}</p>
                  </div>
                </div>

                {/* Slider con Swiper */}
                <div className="p-4 bg-dark">
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={12}
                    slidesPerView={3}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 2800, disableOnInteraction: true }}
                    breakpoints={{
                      320: { slidesPerView: 2 },
                      640: { slidesPerView: 3 },
                      1024: { slidesPerView: 4 }
                    }}
                    onSlideChange={(swiper) => setCurrentDesign(swiper.activeIndex)}
                  >
                    {nailDesigns.map((design, index) => (
                      <SwiperSlide key={design.id}>
                        <div 
                          className="text-center"
                          style={{ cursor: 'pointer', opacity: currentDesign === index ? 1 : 0.75 }}
                          onClick={() => setCurrentDesign(index)}
                        >
                          <img 
                            src={design.fullImg} 
                            alt={design.name}
                            className="rounded-3 mb-2"
                            style={{ 
                              width: '100%', 
                              height: '120px', 
                              objectFit: 'cover',
                              border: currentDesign === index ? '4px solid #FF4DA6' : 'none'
                            }}
                          />
                          <small className="text-white d-block fw-medium">{design.name}</small>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="d-flex justify-content-center gap-3 mt-4">
                <a 
                  href={`https://wa.me/XXXXXXXXX?text=Hola Ana, me gusta el diseño "${nailDesigns[currentDesign].name}". ¿Podemos hacerlo?`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-lg px-5"
                  style={{ backgroundColor: '#FF4DA6', color: '#fff', borderRadius: '50px' }}
                >
                  <i className="bi bi-whatsapp me-2"></i> Quiero este diseño
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galería tradicional */}
      <section className="py-5" style={{ backgroundColor: '#121212', color: '#fff' }}>
        <div className="container">
          <h2 className="text-center display-5 fw-bold mb-5" style={{ color: '#FF4DA6' }}>Todos mis trabajos</h2>
          
          <div className="row g-4">
            {nailDesigns.map((design) => (
              <div key={design.id} className="col-md-6 col-lg-4">
                <div className="card bg-dark border-0 overflow-hidden h-100">
                  <img 
                    src={design.fullImg} 
                    alt={design.name}
                    className="card-img-top"
                    style={{ height: '320px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5>{design.name}</h5>
                    <p className="text-white-50 small">{design.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Galeria;