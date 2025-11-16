import React from 'react';
import './DetailModal.css'; 

const DetailModal = ({ filme, onClose }) => {
    // A desestruturação garante que você tenha acesso a todos os campos
    const { nome, fundoUrl, posterUrl, rating, descricao, generos, idiomas } = filme;

    // Função auxiliar para renderizar estrelas
    const renderRatingStars = () => {
        const fullStars = Math.floor(rating);
        let stars = '⭐'.repeat(fullStars);
        if (rating % 1 !== 0) {
            stars += '✨'; // Meia estrela
        }
        return stars;
    };

    return (
        // Overlay do Modal - Fundo escuro fixo na tela
        <div className="modal-overlay" onClick={onClose}>
            
            {/* Conteúdo principal - Impede que o clique feche o modal */}
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                
                {/* Imagem de Fundo (Backdrop) - Preenchida dinamicamente */}
                <div 
                    className="modal-backdrop" 
                    style={{ backgroundImage: `url(${fundoUrl})` }}
                >
                    <button className="close-button" onClick={onClose}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                        </svg>
                    </button> 
                </div>

                <div className="modal-body-container">
                    
                    {/* Área do Poster (Flutuante) */}
                    <div className="modal-poster-area">
                        <img src={posterUrl} alt={nome} className="modal-poster-img" />
                        <button className="star-icon">⭐</button> {/* Ícone de Favorito */}
                    </div>

                    {/* Detalhes do Filme */}
                    <div className="modal-details">
                        <h1 className="detail-title">{nome}</h1>
                        <p className="detail-rating-text">
                            {renderRatingStars()} <span className="rating-value">({rating})</span>
                        </p>
                        
                        <p className="detail-description">{descricao}</p>
                        
                        <h3 className="detail-genres-label">Gênero</h3>
                        <p className="detail-genres-text">{generos}</p>

                        <h3 className="detail-languages-label">Idiomas Disponíveis</h3>
                        <div className="detail-languages">
                            {idiomas.map(idioma => (
                                <span key={idioma} className="language-badge">
                                    {idioma}
                                </span>
                            ))}
                        </div>

                        <button className="btn-assistir">ASSISTIR</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DetailModal;