import NavBarAdmin from '../../components/admin/NavBarAdmin';
import FundoPerfil from '../../assets/fundoPerfil.png';
import PerfilLogado from '../../assets/perfil-logado.png';
import BotaoLapis from '../../components/BotaoLapis';
import Footer from '../../components/Footer';
import { Link, useNavigate } from "react-router-dom";
import './perfil.css';
import f6 from '../../assets/harry.png';
import f7 from '../../assets/homealone.png';
import f8 from '../../assets/hp.png';

export default function UserPerfil() {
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
                        <p>{user?.nome}</p>
                        <BotaoLapis />
                    </div>

                    <div className='editarFundo'>
                        <BotaoLapis />
                    </div>
                </div>
            </div>

            <section className='favoritos'>
                <h2 className='tituloConteudo'>Favoritos:</h2>
                <div className='filmes2'>
                    <figure className='postesFilmes'>
                        <img src={f6} alt="" />
                    </figure>
                    <figure className='postesFilmes'>
                        <img src={f7} alt="" />
                    </figure>
                    <figure className='postesFilmes'>
                        <img src={f8} alt="" />
                    </figure>
                </div>
            </section>

            
            <div className='botaoMudarPag'>
                <button><Link to="/home">Voltar para a Home</Link></button>
                <button onClick={logout}>Sair</button>
            </div>

            <Footer />
        </main>
    );
}