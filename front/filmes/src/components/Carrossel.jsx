import { Link } from 'react-router-dom';
import React from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';

import './carrossel.css'

// Adicionando 'onFilmeSelect' às props
const Carrossel = ({ titulo, filmes, id, onFilmeSelect }) => { 
    const splideOptions = {
        type: 'slide',
        perPage: 3,
        gap: '1rem',
        rewind: true,
        pagination: false,
        drag: 'free',
        focus: 'left',
        arrows: true,
        breakpoints: {
            1024: { perPage: 3 },
            600: { perPage: 2 },
        }
    };

    return (
        <section className="cardCarrosel">
            <h2 className='tituloTopico'>{titulo}</h2>

            <Splide options={splideOptions} aria-label={`${titulo} Carrossel`} id={id}>

                {filmes.map((filme, index) => (
                    <SplideSlide key={`${id}-${index}`}>
                        <div 
                            className="posterContainer"
                            // Chama a função de seleção de filme, passando o ID
                            onClick={() => onFilmeSelect(filme.id)} 
                        >
                            <figure className="poster">
                                <img src={filme.posterUrl} alt={`Poster ${filme.nome}`} />
                            </figure>

                            <div className="rating">{'⭐'.repeat(filme.rating)}</div>
                            <button className="botaoPlay">
                                <Link>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-play-fill" viewBox="0 0 16 16">
                                        <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393" />
                                    </svg>
                                </Link>
                            </button>
                        </div>
                    </SplideSlide>
                ))}

            </Splide>
        </section>
    );
};

export default Carrossel;