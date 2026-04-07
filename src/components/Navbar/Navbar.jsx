// import { Link, useLocation } from 'react-router-dom'

// const Navbar = () => {
//     const location = useLocation()

//     return (
//       <nav className="navbar navbar-expand-lg fixed-top" style={{ 
//         backgroundColor: '#fff',
//         borderBottom: '3px solid #f694ab'
//       }}>
//         <div className="container">
//           {/* Logo */}
//           <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center" to="/">
//             <span style={{ color: '#f694ab' }}>Ana's</span>
//             <span className="ms-1 text-black">Custom Nails</span>
//           </Link>

//           {/* Botón hamburguesa */}
//           <button 
//             className="navbar-toggler" 
//             type="button" 
//             data-bs-toggle="collapse" 
//             data-bs-target="#navbarNav"
//             aria-controls="navbarNav" 
//             aria-expanded="false" 
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           {/* Menú */}
//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav ms-auto align-items-center gap-1">
//               <li className="nav-item">
//                 <Link
//                   className={`nav-link px-3 ${location.pathname === '/' ? 'active text-pink' : 'text-black'}`} 
//                   to="/"
//                 >
//                   Inicio
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link 
//                   className={`nav-link px-3 ${location.pathname === '/servicios' ? 'active text-pink' : 'text-black'}`} 
//                   to="/servicios"
//                 >
//                   Servicios
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link 
//                   className={`nav-link px-3 ${location.pathname === '/galeria' ? 'active text-pink' : 'text-black'}`} 
//                   to="/galeria"
//                 >
//                   Galería
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link 
//                   className={`nav-link px-3 ${location.pathname === '/ruleta' ? 'active text-pink' : 'text-black'}`} 
//                   to="/ruleta"
//                 >
//                   Ruleta Mágica
//                 </Link>
//               </li>

//               {/* Botón destacado */}
//               <li className="nav-item ms-3">
//                 <Link 
//                   to="/ruleta" 
//                   className="btn btn-pink px-4 py-2 fw-semibold d-flex align-items-center gap-2"
//                 >
//                   <i className="bi bi-sparkles"></i>
//                   Girar Ruleta
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>
//     )
// }

// export default Navbar

import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import './Navbar.css'


const Navbar = () => {
    const [isActive, setActive] = useState(false)

    const toggleClass = () => {
        setActive(!isActive)
    }
    return (
        <>
            <nav className='nav fixed-top' style={{ backgroundColor: '#fff', borderBottom: '3px solid #f694ab'}}>
                <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center" to="/">
                    <span style={{ color: '#f694ab' }}>Ana's</span>
                    <span className="ms-1 text-black">Custom Nails</span>
                </Link>
                <button id='buttonMenu' className='buttonMenu' onClick={toggleClass}>
                    <FontAwesomeIcon icon={faBars} />
                </button>
                <main className='navbar' style={{ backgroundColor: '#fff'}}>
                    <NavLink to={'/'} className={({ isActive }) => isActive ? 'selected' : ''}>
                      Inicio
                    </NavLink>
                    <NavLink to={'/servicios'} className={({ isActive }) => isActive ? 'selected' : ''}>
                        Servicios
                    </NavLink>
                    <NavLink to={'/galeria'} className={({ isActive }) => isActive ? 'selected' : ''}>
                        Galería
                    </NavLink>
                    <NavLink to={'/ruleta'} className={({ isActive }) => isActive ? 'selected' : ''}>
                        Ruleta Mágica
                    </NavLink>
                </main>
            </nav>        
            <nav className={`nav-responsive fixed-top ${isActive ? 'open' : ''}`}>
                <main className={`navbar-responsive ${isActive ? 'open' : ''}`}>
                    <NavLink to={'/'} className={({ isActive }) => isActive ? 'selected' : ''}>
                    
                      Inicio
                    </NavLink>
                    <NavLink to={'/servicios'} className={({ isActive }) => isActive ? 'selected' : ''}>
                    
                      Servicios
                    </NavLink>
                    <NavLink to={'/galeria'} className={({ isActive }) => isActive ? 'selected' : ''}>
                    
                      Galería
                    </NavLink>
                    <NavLink to={'/ruleta'} className={({ isActive }) => isActive ? 'selected' : ''}>
                    
                      Ruleta mágica
                    </NavLink>
                    <p>
                        Copyright &copy;Ana's Custom Nails 2026
                    </p>
                </main>
            </nav>
        </>
    )
}

export default Navbar