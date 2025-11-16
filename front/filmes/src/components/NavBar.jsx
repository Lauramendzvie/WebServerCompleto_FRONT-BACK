import { Link } from 'react-router-dom';
import Logo from '../../public/logo.svg';
import Perfil from '../../public/perfil.svg'
import './navbar.css';

export default function NavBar() {
    return (
        <header>
            <nav>
                <div className='espaco'>
                    <Link to="/home">
                        <h2 className='tituloNavBar'>HOME</h2>
                    </Link>
                </div>
                <div className='espaco2'>
                    <Link to="/Userperfil">
                        <h2 className='tituloNavBar'>PERFIL</h2>
                        <figure className='iconPerfil'>
                            <img src={Perfil} alt="" />
                        </figure>
                    </Link>
                </div>
            </nav>
            <figure className='logoHome'>
                <img src={Logo} alt="A Logo site - Estrela em tons roxos" />
            </figure>

        </header>
    );
}