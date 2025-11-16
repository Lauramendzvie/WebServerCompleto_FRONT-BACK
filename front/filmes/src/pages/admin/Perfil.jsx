import NavBarAdmin from '../../components/admin/NavBarAdmin';
import FundoPerfil from '../../assets/fundoPerfil.png';
import PerfilLogado from '../../assets/perfil-logado.png';
import BotaoLapis from '../../components/BotaoLapis';
import Lapis from '../../assets/lapis.png';
import Lixo from '../../assets/lixo.png';
import Mais from '../../assets/+.png'
import Footer from '../../components/Footer';
import { Link, useNavigate } from "react-router-dom";
import './perfil.css';

export default function AdminPerfil() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("userLogged"));

    function logout() {
        localStorage.removeItem("userLogged");
        navigate("/login");
    }

    return (
        <main className='perfil'>
            <NavBarAdmin />
            <figure className='fundoPerfil'>
                <img src={FundoPerfil} alt="img de fundo - paisagem em tons roxos" />
            </figure>

            <div className='containerController'>
                <div className='containerPerfil'>
                    <BotaoLapis className="b1" />
                    <figure className='perfilLogado'>
                        <img src={PerfilLogado} alt="icon de usuario logado" />
                    </figure>
                </div>

                <div className='User'>
                    <div className='juntar'>
                        <p className='nomeAdmin'>{user?.nome}</p>
                        <BotaoLapis />
                    </div>


                    <p className='identificador'>Administrador</p>
                    <div className='editarFundo'>
                        <BotaoLapis />
                    </div>

                </div>
            </div>

            <div className='funcoes'>
                <button className='botaoAcao'>
                    <figure className='imgAcao'>
                        <img src={Mais} alt="icon de mais" />
                    </figure>
                    <Link to='/adicionar'>
                        <p>Adicionar Filme</p>
                    </Link>

                </button>
                <button className='botaoAcao'>
                    <figure className='imgAcao'>
                        <img src={Lixo} alt="icon de lixo" />
                    </figure>
                    <Link to='/excluir'>
                        <p>Excluir Filme</p>
                    </Link>

                </button>
                <button className='botaoAcao'>
                    <figure className='imgAcao'>
                        <img src={Lapis} alt="icon de lapis de escrever" />
                    </figure>
                    <Link to='/editar'>
                        <p>Editar Filme</p>
                    </Link>
                </button>

            </div>

            <div className='botaoMudarPag'>
                <button><Link to="/admin">Voltar para a Home</Link></button>
                <button onClick={logout}>Sair</button>
            </div>

            



            <Footer />
        </main>
    );
}