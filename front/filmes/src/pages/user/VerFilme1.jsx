import { Link } from "react-router";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";
import P1 from '../../assets/pt1.png';
import P2 from '../../assets/pt2.png';
import P3 from '../../assets/p3.png';
import './verfilme1.css';

export default function Filme1() {
    return (
        <main className="paginaFilmeMari">
            <NavBar />

            <section className="filme1">
                <h1 className="tituloFilme1">O MUNDO DE MARI</h1>

                <div className="conjutoEstrelas">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-star" viewBox="0 0 16 16">
                        <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />
                    </svg>
                    <p className="pontuacaoEstrelas">4.8</p>
                </div>
                <p className="descricaoFilme1">
                    Conheça a história da pimpolha mariany nesta série incrivel que mergulha em um mundo de fantasia e romances inesperados e cheios de obstáculos que nossa Mariany terá que enfrentar bravamente!
                </p>

                <h3 className="generoFilme1">Gênero</h3>
                <p className="genero1">Ação / Fantasia /  Romance</p>

                <div className="botoes">
                    <Link><button className="botaoAssistar">ASSISTIR</button></Link>
                </div>
            </section>

            <div className="continuarAssistindo">
                <div className="blocoOrganizacao">
                    <figure className="capaParte">
                        <img src={P1} alt="capa do ep1 - um barco magico com duas pessoas nele" />
                    </figure>
                    <div className="infoParte">
                        <h3 className="tituloParte">O BARCO ENCANTADO</h3>
                        <p className="descricaoParte">
                            Mari encontra um barco encantado com lendas e segredos que despertaram sua curiosidade.
                        </p>
                        <div className="bloco10">
                            <p className="duracao">42 minutos</p>
                            <button className="botaoAssistir">Assistir Novamente</button>
                        </div>
                    </div>
                </div>

                <div className="blocoOrganizacao">
                    <figure className="capaParte">
                        <img src={P2} alt="capa do ep2 - universo roxo" />
                    </figure>
                    <div className="infoParte">
                        <h3 className="tituloParte">O UNIVERSO DA MARI</h3>
                        <p className="descricaoParte">
                           Após se ver nas lendas do barco, Mari descobre ser dona de grandes poderes e conhecimentos antigos.
                        </p>
                        <div className="bloco10">
                            <p className="duracao">45 minutos</p>
                            <button className="botaoAssistir">Assistir Novamente</button>
                        </div>
                    </div>
                </div>

                <div className="blocoOrganizacao">
                    <figure className="capaParte">
                        <img src={P3} alt="capa do ep3 - céu com estrelas" />
                    </figure>
                    <div className="infoParte">
                        <h3 className="tituloParte">EU POSSO TOCAR O CÉU?</h3>
                        <p className="descricaoParte">
                           Com muito conhecimento, sonhar se torna algo lúdico, e mari projeta seus sonhos em sua realidade em busca da realização.
                        </p>
                        <div className="bloco10">
                            <p className="duracao">40 minutos</p>
                            <button className="botaoAssistir">Assistir</button>
                        </div>
                    </div>
                </div>

            </div>

            <Footer />

        </main>
    );
}