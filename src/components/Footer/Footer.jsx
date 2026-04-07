import { Col, Container, Row } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer py-5 text-white" style={{ backgroundColor: '#0a0a0a' }}>
            <Container>
                <Row className="gy-5">
                    {/* Columna 1 - Logo e info */}
                    <Col md={5}>
                        <h4 className="fw-bold fs-3 mb-3">
                            Ana's <span style={{ color: '#f694ab' }}>Custom Nails</span>
                        </h4>
                        <p className="text-white-50">
                            Uñas personalizadas con estilo y actitud.<br />
                        </p>
                    </Col>

                    {/* Columna 2 - Enlaces rápidos */}
                    <Col md={3}>
                        <h5 className="fw-semibold mb-3">Enlaces</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">  
                                <NavLink to={'/'} className={({ isActive }) => isActive ? 'selected' : ''}>
                                    Inicio
                                </NavLink>
                            </li>
                            <li className="mb-2"> 
                                <NavLink to={'/servicios'} className={({ isActive }) => isActive ? 'selected' : ''}>
                                    Servicios
                                </NavLink>
                            </li>
                            <li className="mb-2">   
                                <NavLink to={'/galeria'} className={({ isActive }) => isActive ? 'selected' : ''}>
                                    Galería
                                </NavLink>
                            </li>
                            <li className="mb-2"> 
                                <NavLink to={'/ruleta'} className={({ isActive }) => isActive ? 'selected' : ''}>
                                    Ruleta Mágica
                                </NavLink>
                            </li>
                        </ul>
                    </Col>

                    {/* Columna 3 - Contacto */}
                    <Col md={4}>
                        <h5 className="fw-semibold mb-3">Contacto</h5> 
                        <div className="d-flex align-items-center gap-3 mb-3">
                            <i className="bi bi-whatsapp fs-4" style={{ color: '#f694ab' }}></i>
                            <div>
                                <a 
                                    href="https://wa.me/+34624981300"
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-white text-decoration-none fs-5 fw-medium">
                                    +34 624 98 13 00
                                </a>
                                <p className="small text-white-50 mb-0">Respuesta rápida</p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center gap-3 mb-3">
                            <i className="bi bi-instagram fs-4" style={{ color: '#f694ab' }}></i>
                            <a 
                                href="https://instagram.com/anas_custom_nails" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-white text-decoration-none">
                                    @anascustomnails
                            </a>
                        </div>

                        <div className="d-flex align-items-center gap-3">
                            <i className="bi bi-geo-alt fs-4" style={{ color: '#f694ab' }}></i>
                            <span className="text-white-50">Calle de Ferraz, 4, 28807 Alcalá de Henares, Madrid</span>
                        </div>
                    </Col>
                </Row>
                {/* Línea separadora */}
                <hr className="my-5 border-secondary" />
                <div className="text-center text-white-50 small">
                    © 2026 Ana's Custom Nails • Hecho con ❤️ para clientas increíbles
                </div>
            </Container>
        </footer>
    )
}

export default Footer