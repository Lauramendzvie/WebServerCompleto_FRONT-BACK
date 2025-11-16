import { Link } from 'react-router-dom';
import Icon from '../../assets/icon-elementoFilme.png';
import Lapis from '../../assets/lapis.png';
import NavBarAdmin from '../../components/admin/NavBarAdmin';
import Footer from '../../components/Footer';
import './modificacoes.css';

export default function Editar() {
    return (
        <main className='modificacoesMain'>
            <NavBarAdmin />

            <h1 className='tituloPagina'>Editar Filme</h1>

            <div className='elementos'>
                <figure className='iconClaquete'>
                    <img src={Icon} alt="icon de claquete" />
                </figure>

                <figure className='containerIcon'>
                    <img src={Lapis} alt="icon de lapis" />
                </figure>
            </div>
            <form className='form'>
                <div className='conjuntoLabelInp'>

                    <div className='organizar3'>
                        <div className='organizar2'>
                            <label className='label'>Título Do Filme:</label>
                            <input className='input1' type="text" />
                        </div>

                        <div className='organizar2'>
                            <label className='label'>Novo Título:</label>
                            <input className='input1' type="text" />
                        </div>
                    </div>

                    <div className='organizar3'>
                        <div className='organizar2'>
                            <label className='label'>Gênero Do Filme:</label>
                            <input className='input1' type="text" />
                        </div>

                        <div className='organizar2'>
                            <label className='label'>Produtura do Filme:</label>
                            <input className='input1' type="text" />
                        </div>
                    </div>
                    <div className='organizar3'>
                        <div className='organizar2'>
                            <label className='label'>Diretor Do Filme:</label>
                            <input className='input1' type="text" />
                        </div>

                        <div className='organizar2'>
                            <label className='label'>Novo Diretor Do Filme:</label>
                            <input className='input1' type="text" />
                        </div>
                    </div>
                    <div className='organizar3'>
                        <div className='organizar2'>
                            <label className='label'>Data de Lançamento:</label>
                            <div className='calendario'>
                                <input className='date' type="number" placeholder='MM' />
                                <input className='date' type="number" placeholder='DD' />
                                <input className='date' type="number" placeholder='YY' />
                            </div>
                        </div>

                        <div className='organizar2'>
                            <label className='label'>Nova Data:</label>
                            <div className='calendario'>
                                <input className='date' type="number" placeholder='MM' />
                                <input className='date' type="number" placeholder='DD' />
                                <input className='date' type="number" placeholder='YY' />
                            </div>
                        </div>
                    </div>
                    <div className='organizar3'>
                        <div className='organizar2'>
                            <label className='label'>Atores Principais:</label>
                            <input className='input1' type="text" />
                        </div>

                        <div className='organizar2'>
                            <label className='label'>Novos Atores Principais:</label>
                            <input className='input1' type="text" />
                        </div>
                    </div>
                </div>



                <label className='label'>Sinopse Nova:</label>
                <input className='sinopse' type="text" />

                <div className='botoesForm'>
                    <button className='cancelar'>
                        <Link to='/perfil'>Cancelar</Link>
                    </button>

                    <button className='botaoAdd'>
                        <Link>Adicionar</Link>
                    </button>
                </div>

            </form>

            <Footer />
        </main>
    );
}