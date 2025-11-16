import { Link } from 'react-router-dom';
import Icon from '../../assets/icon-elementoFilme.png';
import Lixo from '../../assets/lixo.png';
import NavBarAdmin from '../../components/admin/NavBarAdmin';
import Footer from '../../components/Footer';
import './modificacoes.css';

export default function Excluir() {
    return (
        <main className='modificacoesMain'>
            <NavBarAdmin />

            <h1 className='tituloPagina'>Remover Filme</h1>

            <div className='elementos'>
                <figure className='iconClaquete'>
                    <img src={Icon} alt="icon de claquete" />
                </figure>

                <figure className='containerIcon'>
                    <img src={Lixo} alt="icon de lixo" />
                </figure>
            </div>
            <form className='form'>
                <label className='label'>Titulo do Filme:</label>
                <input type="text" className='input in1' />

                <div className='conjuntoLabelInp'>

                    <div className='organizar3'>
                        <div className='organizar2'>
                            <label className='label'>Gênero do Filme:</label>
                            <input className='input1' type="text" />
                        </div>

                        <div className='organizar2'>
                            <label className='label'>Produtora do Filme:</label>
                            <input className='input1' type="text" />
                        </div>
                    </div>

                    <div className='organizar3'>
                        <div className='organizar2'>
                            <label className='label'>Diretor do Filme:</label>
                            <input className='input1' type="text" />
                        </div>

                        <div className='organizar2'>
                            <label className='label'>Atores Principais:</label>
                            <input className='input1' type="text" />
                        </div>
                    </div>

                </div>

                <label className='label'>Data de Lançamento:</label>
                <div className='calendario'>
                    <input className='date' type="number" placeholder='MM' />
                    <input className='date' type="number" placeholder='DD' />
                    <input className='date' type="number" placeholder='YY' />
                </div>

                <label className='label'>Motivo da Remoção:</label>
                <input className='sinopse' type="text" />

                <div className='botoesForm'>
                    <button className='cancelar'>
                        <Link to='/perfil'>Cancelar</Link>
                    </button>

                    <button className='botaoAdd'>
                        <Link>Excluir</Link>
                    </button>
                </div>

            </form>

            <Footer />
        </main>
    );
}