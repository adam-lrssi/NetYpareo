import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import des pages
// Accueil
import Home from '../Pages/Accueil/Accueil'

//Login - Élèves - Professeurs - Pédagogie 
import Login_Eleves from '../Pages/Eleves/Login/Login'
import Login_Professeur from '../Pages/Professeur/Login/Login';
import Login_Pedagogie from '../Pages/Pedagogie/Login/Login';

// App - Eleves
import Accueil_Eleves from '../Pages/Eleves/App/Accueil';

export default function AppRouter() {
    return(
        <Router>
            <Routes>
                {/* Accueil */}
                <Route path='/' element={<Home />} />

                {/* Login pages */}
                <Route path='/login/eleves' element={<Login_Eleves />} />
                <Route path='/login/professeur' element={<Login_Professeur />} />
                <Route path='/login/pedagogie' element={<Login_Pedagogie />} />

                {/* App - Eleves */}
                <Route path='/accueil/eleve/' element={<Accueil_Eleves />} />
            </Routes>
        </Router>
    )
}