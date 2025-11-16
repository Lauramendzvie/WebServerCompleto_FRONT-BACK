import Logo from '../../../public/logo.svg';
import Perfil from '../../../public/perfil.svg'
import { Link } from 'react-router-dom';
import '../navbar.css';

export default function NavBarAdmin() {
    return (
        <header>
            <nav>
                <div className='espaco'>
                    <Link to="/admin">
                        <h2 className='tituloNavBar'>HOME</h2>
                    </Link>
                </div>
                <div className='espaco2'>
                    <Link to="/perfil">
                        <h2 className='tituloNavBar'>PERFIL</h2>
                        <figure className='iconPerfil'>
                            <img src={Perfil} alt="" />
                        </figure>
                    </Link>
                </div>
            </nav>
            <figure className='logoHome'>
                <img src={Logo} alt="" />
            </figure>

        </header>
    );
}