import { useState, useRef } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const Ruleta = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef(null);

  const designs = [
    { id: 1, name: "Rosa Chicle Chrome", color: "#FF4DA6", emoji: "💖", img: "/images/designs/design1.png" },
    { id: 2, name: "Negro Mate con Oro", color: "#121212", emoji: "✨", img: "/images/designs/design2.png" },
    { id: 3, name: "Floral Rosa y Negro", color: "#FF69B4", emoji: "🌸", img: "/images/designs/design3.png" },
    { id: 4, name: "Chrome Plateado", color: "#C0C0C0", emoji: "🌟", img: "/images/designs/design4.png" },
    { id: 5, name: "Corazones 3D", color: "#FF1493", emoji: "❤️", img: "/images/designs/design5.png" },
    { id: 6, name: "Minimal Líneas Negras", color: "#1A1A1A", emoji: "⚡", img: "/images/designs/design6.png" },
    { id: 7, name: "Glitter Rosa Intenso", color: "#FF4DA6", emoji: "🌈", img: "/images/designs/design7.png" },
    { id: 8, name: "Efecto Mármol Negro", color: "#2C2C2C", emoji: "🖤", img: "/images/designs/design8.png" },
  ];

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWinner(null);

    const extraSpins = Math.floor(Math.random() * 5) + 6;
    const randomDegree = Math.floor(Math.random() * 360);
    const total = rotation + extraSpins * 360 + randomDegree;

    setRotation(total);

    setTimeout(() => {
      const normalized = total % 360;
      const index = Math.floor((360 - normalized) / 45) % 8;
      setWinner(designs[index]);
      setIsSpinning(false);
    }, 4200);
  };

  return (
    <>
      <Navbar />

      <div className="min-vh-100 py-5" style={{ backgroundColor: '#121212' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-white">Ruleta Mágica <i className="bi bi-sparkles" style={{ color: '#FF4DA6' }}></i></h1>
            <p className="lead text-white-50">Pulsa y descubre tu diseño del día</p>
          </div>

          {/* Ruleta */}
          <div className="mx-auto position-relative" style={{ maxWidth: '440px' }}>
            <div className="position-absolute top-0 start-50 translate-middle-x" style={{ zIndex: 10, fontSize: '3rem' }}>▼</div>
            
            <div
              ref={wheelRef}
              style={{
                width: '440px', height: '440px',
                border: '20px solid #FF4DA6',
                borderRadius: '50%',
                transition: isSpinning ? 'transform 4.2s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none',
                transform: `rotate(${rotation}deg)`,
                boxShadow: '0 15px 40px rgba(0,0,0,0.6)'
              }}
              className="mx-auto overflow-hidden"
            >
              <svg width="100%" height="100%" viewBox="0 0 100 100">
                {designs.map((d, i) => {
                  const angle = 360 / designs.length;
                  const start = i * angle;
                  const mid = start + angle / 2;
                  const rad = (mid * Math.PI) / 180;
                  const x = 50 + 35 * Math.cos(rad);
                  const y = 50 + 35 * Math.sin(rad);
                  return (
                    <g key={d.id}>
                      <path d={`M50 50 L${50+50*Math.cos(start*Math.PI/180)} ${50+50*Math.sin(start*Math.PI/180)} A50 50 0 0 1 ${50+50*Math.cos((start+angle)*Math.PI/180)} ${50+50*Math.sin((start+angle)*Math.PI/180)} Z`} fill={d.color} stroke="#121212" strokeWidth="3" />
                      <text x={x} y={y} fill="#fff" fontSize="4" fontWeight="700" textAnchor="middle" dominantBaseline="middle" transform={`rotate(${mid-90} ${x} ${y})`}>{d.emoji}</text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="position-absolute top-50 start-50 translate-middle bg-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '90px', height: '90px', border: '12px solid #FF4DA6' }}>
              <div className="bg-dark rounded-circle" style={{ width: '45px', height: '45px' }}></div>
            </div>
          </div>

          <div className="text-center mt-5">
            <button onClick={spinWheel} disabled={isSpinning}
              className="btn btn-lg px-5 py-4 fw-bold fs-3 rounded-pill"
              style={{ backgroundColor: '#FF4DA6', color: '#fff', minWidth: '300px' }}>
              {isSpinning ? 'Girando...' : '¡GIRAR LA RULETA!'}
            </button>
          </div>
        </div>
      </div>

      {/* MODAL DEL GANADOR */}
      {winner && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content" style={{ borderRadius: '24px', border: '6px solid #FF4DA6' }}>
              <div className="modal-header border-0">
                <h3 className="modal-title fw-bold" style={{ color: '#FF4DA6' }}>¡Tu diseño ganador!</h3>
                <button type="button" className="btn-close" onClick={() => setWinner(null)}></button>
              </div>
              <div className="modal-body text-center">
                <img src={winner.img} alt={winner.name} className="img-fluid mx-auto mb-4" style={{ maxHeight: '320px' }} />
                <h2 style={{ color: winner.color }}>{winner.emoji} {winner.name}</h2>
                <p className="lead">Este diseño va a quedar espectacular en tus uñas</p>
              </div>
              <div className="modal-footer border-0 justify-content-center gap-3 pb-4">
                <button className="btn btn-outline-dark px-4" onClick={() => setWinner(null)}>Girar otra vez</button>
                <a href={`https://wa.me/XXXXXXXXX?text=Hola Ana, me salió en la ruleta: ${winner.name}. Quiero hacérmelo!`} 
                   target="_blank" rel="noopener noreferrer"
                   className="btn px-5" style={{ backgroundColor: '#FF4DA6', color: '#fff' }}>
                  <i className="bi bi-whatsapp me-2"></i> Pedirlo ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Ruleta;