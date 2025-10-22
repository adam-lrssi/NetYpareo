import { Link } from 'react-router-dom';

// Import css
import './css/home.css'


export default function Home() {
    return(
        <div className="container-home">
            <div className="header-home">
                <div className="logo">
                    <img src="../../public/logo.png" alt="Logo IMIE Paris " />
                </div>

                <div className="content-home">
                    <div className="rect">
                        <div className="row">
                            <Link to={'/login/eleves'}>
                                <div className="card">
                                    <i className="fa-solid fa-user-graduate"></i>
                                    <p>Élèves</p>
                                </div>
                            </Link>
                            <Link to={'/login/professeur'}>
                                <div className="card">
                                    <i className="fa-solid fa-user-tie"></i>
                                    <p>Professeurs</p>
                                </div>
                            </Link>
                            <Link to={'/login/pedagogie'}>
                                <div className="card">
                                    <i className="fa-solid fa-users"></i>
                                    <p>Pédagogie</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} 