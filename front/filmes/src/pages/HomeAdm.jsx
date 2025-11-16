import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NavBarAdmin from "../components/admin/NavBarAdmin";
import Carrossel from "../components/Carrossel";
import DetailModal from "../components/DetailModal";
import { dadosCarrossel, todosOsFilmes } from "../data/filmes";
import Footer from "../components/Footer";
import './home.css'; 


export default function AdminHome() { 
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);

  const handleFilmeClick = (filmeId) => {
    // Lógica para abrir o modal
    const filme = todosOsFilmes.find(f => f.id === filmeId);
    setFilmeSelecionado(filme);
  };

  const handleCloseModal = () => {
    // Lógica para fechar o modal
    setFilmeSelecionado(null);
  };

  return (
    <main className="home">
      <NavBarAdmin /> 
      <section className="filme1">
        <h1 className="tituloFilme1">O MUNDO DE MARI</h1> 

        <div className="conjutoEstrelas">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-star" viewBox="0 0 16 16">
            <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />
          </svg>
          <p className="pontuacaoEstrelas">4.8</p>
        </div>
        <p className="descricaoFilme1">
          Conheça a história da pimpolha mariany nesta série incrivel que mergulha em um mundo de fantasia e romances inesperados e cheios de obstáculos que nossa Mariany terá que enfrentar bravamente!
        </p>

        <h3 className="generoFilme1">Gênero</h3>
        <p className="genero1">Ação / Fantasia /  Romance</p>

        <div className="botoes">
          <Link to='/filme1'><button className="botaoAssistar">ASSISTIR</button></Link>
          <button className="botaoVerMais" onClick={() => handleFilmeClick(1)}>VER MAIS</button>
        </div>
      </section>

      {dadosCarrossel.map((categoria) => (
        <Carrossel 
          key={categoria.id}
          titulo={categoria.titulo}
          filmes={categoria.filmes}
          id={`splide-${categoria.id}`}
          onFilmeSelect={handleFilmeClick}
        />
      ))}

      <Footer />
      
      {/* Modal de Detalhes */}
      {filmeSelecionado && (
        <DetailModal 
          filme={filmeSelecionado} 
          onClose={handleCloseModal}
        />
      )}
    </main>
  );
}