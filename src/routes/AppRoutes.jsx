import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Services from '../pages/Services'
import Gallery from '../pages/Gallery'
import Roulette from '../pages/Roulette'


const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/servicios' element={<Services />} />
            <Route path='/galeria' element={<Gallery />} />
            <Route path='/ruleta' element={<Roulette />} />
        </Routes>
    )
}

export default AppRoutes