CREATE DATABASE webserver;
USE webserver;

CREATE TABLE diretor (
    id_diretor INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(15),
    sobrenome VARCHAR(20),
    genero ENUM('Feminino', 'Masculino', 'Não Binário'),
    nacionalidade VARCHAR(50)
);

CREATE TABLE genero (
    id_genero INT PRIMARY KEY AUTO_INCREMENT,
    tipo VARCHAR(50)
);

CREATE TABLE pais (
    id_pais INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50),
    continente VARCHAR(50)
);

CREATE TABLE ator (
    id_ator INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(15),
    sobrenome VARCHAR(20),
    genero ENUM('Feminino', 'Masculino'),
    nacionalidade VARCHAR(50)
);

CREATE TABLE linguagem (
    id_linguagem INT PRIMARY KEY AUTO_INCREMENT,
    idioma VARCHAR(20)
);

CREATE TABLE produtora (
    id_produtora INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(70),
    id_pais INT,
    FOREIGN KEY (id_pais) REFERENCES pais(id_pais)
);

CREATE TABLE filmes (
    id_filme INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(100),
    orcamento FLOAT,
    id_diretor INT,
    tempo_de_duracao TIME,
    ano YEAR,
    poster TEXT,
    id_pais INT,
    id_linguagem INT,
    id_genero INT,
    id_ator INT,
    id_produtora INT,
    FOREIGN KEY (id_diretor) REFERENCES diretor(id_diretor),
    FOREIGN KEY (id_pais) REFERENCES pais(id_pais),
    FOREIGN KEY (id_linguagem) REFERENCES linguagem(id_linguagem),
    FOREIGN KEY (id_genero) REFERENCES genero(id_genero),
    FOREIGN KEY (id_ator) REFERENCES ator(id_ator),
    FOREIGN KEY (id_produtora) REFERENCES produtora(id_produtora)
);

CREATE TABLE filmeAtor (
    id_AtorFilme INT PRIMARY KEY AUTO_INCREMENT,
    id_filme INT,
    id_ator INT,
    FOREIGN KEY (id_filme) REFERENCES filmes(id_filme),
    FOREIGN KEY (id_ator) REFERENCES ator(id_ator)
);

CREATE TABLE filmeProdutora (
    id_ProdutoraFilme INT PRIMARY KEY AUTO_INCREMENT,
    id_filme INT,
    id_produtora INT,
    FOREIGN KEY (id_filme) REFERENCES filmes(id_filme),
    FOREIGN KEY (id_produtora) REFERENCES produtora(id_produtora)
);

CREATE TABLE filmeLinguagem (
    id_LinguagemFilme INT PRIMARY KEY AUTO_INCREMENT,
    id_filme INT,
    id_linguagem INT,
    FOREIGN KEY (id_filme) REFERENCES filmes(id_filme),
    FOREIGN KEY (id_linguagem) REFERENCES linguagem(id_linguagem)
);

CREATE TABLE filmeGenero (
    id_GeneroFilme INT PRIMARY KEY AUTO_INCREMENT,
    id_filme INT,
    id_genero INT,
    FOREIGN KEY (id_filme) REFERENCES filmes(id_filme),
    FOREIGN KEY (id_genero) REFERENCES genero(id_genero)
);

INSERT INTO genero (tipo) VALUES
('Animação'), ('Aventura'), ('Comédia'), ('Fantasia'), ('Musical'),
('Ação'), ('Drama'), ('Ficção Científica'), ('Infantil'), ('Suspense');

INSERT INTO pais (nome, continente) VALUES
('Estados Unidos', 'América do Norte'), ('Reino Unido', 'Europa'),
('Canadá', 'América do Norte'), ('França', 'Europa'), ('Japão', 'Ásia'),
('Brasil', 'América do Sul'), ('Alemanha', 'Europa'), ('Coreia do Sul', 'Ásia');

INSERT INTO linguagem (idioma) VALUES
('Inglês'), ('Espanhol'), ('Português'), ('Francês'), ('Japonês'), ('Alemão'), ('Coreano');

INSERT INTO diretor (nome, sobrenome, genero, nacionalidade) VALUES
('Hayao', 'Miyazaki', 'Masculino', 'Japão'),
('Makoto', 'Shinkai', 'Masculino', 'Japão'),
('Pete', 'Docter', 'Masculino', 'Estados Unidos'),
('Brad', 'Bird', 'Masculino', 'Estados Unidos'),
('Joaquim', 'Dos Santos', 'Masculino', 'Portugal'),
('Byron', 'Howard', 'Masculino', 'Estados Unidos'),
('Carlos', 'Saldanha', 'Masculino', 'Brasil'),
('Maggie', 'Kang', 'Feminino', 'Estados Unidos'),
('John', 'Lasseter', 'Masculino', 'Estados Unidos'),
('Andrew', 'Stanton', 'Masculino', 'Estados Unidos');

INSERT INTO ator (nome, sobrenome, genero, nacionalidade) VALUES
('Tom', 'Hanks', 'Masculino', 'Estados Unidos'),
('Tim', 'Allen', 'Masculino', 'Estados Unidos'),
('Chris', 'Pratt', 'Masculino', 'Estados Unidos'),
('Hailee', 'Steinfeld', 'Feminino', 'Estados Unidos'),
('Shameik', 'Moore', 'Masculino', 'Estados Unidos'),
('Auli\'i', 'Cravalho', 'Feminino', 'Estados Unidos'),
('Kristen', 'Bell', 'Feminino', 'Estados Unidos'),
('Hana', 'Kim', 'Feminino', 'Coreia do Sul'),
('Rumi', 'Hiiragi', 'Feminino', 'Japão'),
('Ryunosuke', 'Kamiki', 'Masculino', 'Japão'),
('Ellen', 'DeGeneres', 'Feminino', 'Estados Unidos'),
('Amy', 'Poehler', 'Feminino', 'Estados Unidos');

INSERT INTO produtora (nome, id_pais) VALUES
('Pixar', 1), ('Walt Disney Animation', 1), ('Studio Ghibli', 5),
('DreamWorks Animation', 1), ('Sony Pictures Animation', 1),
('Illumination', 1), ('CoMix Wave Films', 5), ('Netflix Animation', 1);

INSERT INTO filmes (titulo, orcamento, id_diretor, tempo_de_duracao, ano, poster, id_pais, id_linguagem, id_genero, id_ator, id_produtora) VALUES
('K-Pop: Caçadoras de Demônios', 100000000.00, 8, '01:45:00', 2025, 'https://br.web.img2.acsta.net/c_310_420/img/3d/44/3d44122e837e6184afdb7e7c3e1da3df.png', 1, 7, 1, 8, 5),
('Homem-Aranha: Através do Aranhaverso', 150000000.00, 5, '02:20:00', 2023, 'https://www.sonypictures.com.br/sites/brazil/files/2023-08/SN_HomemAranha_1400x2100%20%281%29.jpg', 1, 1, 1, 5, 5),
('A Viagem de Chihiro', 19000000.00, 1, '02:05:00', 2001, 'https://br.web.img3.acsta.net/pictures/210/527/21052756_20131024195513383.jpg', 5, 5, 1, 9, 3),
('Toy Story', 30000000.00, 9, '01:21:00', 1995, 'https://br.web.img3.acsta.net/medias/nmedia/18/91/05/36/20127436.jpg', 1, 1, 1, 1, 1),
('Your Name', 3000000.00, 2, '01:52:00', 2016, 'https://br.web.img3.acsta.net/pictures/17/10/04/19/01/4966397.jpg', 5, 5, 1, 10, 7),
('Divertida Mente', 175000000.00, 3, '01:35:00', 2015, 'https://br.web.img3.acsta.net/pictures/15/05/14/14/20/365361.jpg', 1, 1, 1, 12, 1),
('Super Mario Bros. O Filme', 100000000.00, 6, '01:32:00', 2023, 'https://www.universalpics.com.br/tl_files/content/movies/super_mario_bros/posters/01.jpg', 1, 1, 1, 3, 6),
('Frozen: Uma Aventura Congelante', 150000000.00, 6, '01:42:00', 2013, 'https://br.web.img2.acsta.net/pictures/210/461/21046189_20131002174340886.jpg', 1, 1, 1, 7, 2),
('Rio', 90000000.00, 7, '01:36:00', 2011, 'https://upload.wikimedia.org/wikipedia/pt/thumb/0/09/Rio_poster.jpg/250px-Rio_poster.jpg', 1, 1, 1, 1, 4),
('Os Incríveis', 92000000.00, 4, '01:55:00', 2004, 'https://br.web.img3.acsta.net/medias/nmedia/18/90/98/38/20123472.jpg', 1, 1, 1, 3, 1),
('Meu Amigo Totoro', 4000000.00, 1, '01:26:00', 1988, 'https://cdn.cineflix.com.br/midia/64ff3e71c89dfe38e1c91e0283c3b884d790e6a0d03c4cfacbed5822636bf1b3.png', 5, 5, 1, 9, 3),
('Procurando Nemo', 94000000.00, 10, '01:40:00', 2003, 'https://br.web.img3.acsta.net/medias/nmedia/18/91/25/21/20154443.jpg', 1, 1, 1, 11, 1),
('Shrek', 60000000.00, 10, '01:30:00', 2001, 'https://br.web.img2.acsta.net/medias/nmedia/18/91/54/04/20150812.jpg', 1, 1, 1, 3, 4),
('Moana', 150000000.00, 6, '01:47:00', 2016, 'https://br.web.img3.acsta.net/pictures/16/09/12/22/13/415370.jpg', 1, 1, 1, 6, 2),
('Zootopia', 150000000.00, 6, '01:48:00', 2016, 'https://ingresso-a.akamaihd.net/img/cinema/cartaz/14839-cartaz.jpg', 1, 1, 1, 7, 2),
('Meu Malvado Favorito', 69000000.00, 6, '01:35:00', 2010, 'https://br.web.img3.acsta.net/medias/nmedia/18/87/89/83/20028679.jpg', 1, 1, 1, 3, 6),
('Homem-Aranha no Aranhaverso', 90000000.00, 5, '01:57:00', 2018, 'https://www.sonypictures.com.br/sites/brazil/files/2023-06/1400x2100.jpg', 1, 1, 1, 5, 5),
('O Castelo Animado', 24000000.00, 1, '01:59:00', 2004, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm7ZJ1LTX61v1ENZDxHWb0ANmZHZD1ecEuHQ&s', 5, 5, 1, 9, 3),
('Ratatouille', 150000000.00, 4, '01:51:00', 2007, 'https://uauposters.com.br/media/catalog/product/8/9/893420220526-uau-posters-ratatouille-filmes-infantil-3.jpg', 1, 1, 1, 12, 1),
('Toy Story 2', 90000000.00, 9, '01:32:00', 1999, 'https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/91/05/37/20127443.jpg', 1, 1, 1, 1, 1);

INSERT INTO filmeAtor (id_filme, id_ator) VALUES
(1, 8), (2, 5), (2, 4), (3, 9), (4, 1), (4, 2), (5, 10), (6, 12), (7, 3),
(8, 7), (9, 1), (10, 3), (11, 9), (12, 11), (13, 3), (14, 6), (15, 7),
(16, 3), (17, 5), (17, 4), (18, 9), (19, 12), (20, 1), (20, 2);

INSERT INTO filmeGenero (id_filme, id_genero) VALUES
(1, 1), (1, 5), (1, 6), (2, 1), (2, 6), (2, 2), (3, 1), (3, 4), (3, 2),
(4, 1), (4, 3), (4, 9), (5, 1), (5, 7), (5, 4), (6, 1), (6, 3), (6, 9),
(7, 1), (7, 3), (7, 2), (8, 1), (8, 5), (8, 4), (9, 1), (9, 3), (9, 2),
(10, 1), (10, 6), (10, 2), (11, 1), (11, 4), (11, 9), (12, 1), (12, 2),
(13, 1), (13, 3), (13, 4), (14, 1), (14, 5), (14, 2), (15, 1), (15, 3),
(16, 1), (16, 3), (17, 1), (17, 6), (17, 8), (18, 1), (18, 4), (18, 2),
(19, 1), (19, 3), (19, 7), (20, 1), (20, 3), (20, 2);

INSERT INTO filmeLinguagem (id_filme, id_linguagem) VALUES
(1, 7), (1, 1), (1, 3), (2, 1), (2, 3), (3, 5), (3, 1), (3, 3), (4, 1),
(4, 3), (5, 5), (5, 1), (5, 3), (6, 1), (6, 3), (7, 1), (7, 3), (8, 1),
(8, 3), (9, 1), (9, 3), (10, 1), (10, 3), (11, 5), (11, 3), (12, 1),
(12, 3), (13, 1), (13, 3), (14, 1), (14, 3), (15, 1), (15, 3), (16, 1),
(17, 1), (18, 5), (18, 3), (19, 1), (19, 3), (20, 1), (20, 3);

INSERT INTO filmeProdutora (id_filme, id_produtora) VALUES
(1, 5), (1, 8), (2, 5), (3, 3), (4, 1), (4, 2), (5, 7), (6, 1), (6, 2),
(7, 6), (8, 2), (9, 4), (10, 1), (10, 2), (11, 3), (12, 1), (12, 2),
(13, 4), (14, 2), (15, 2), (16, 6), (17, 5), (18, 3), (19, 1), (19, 2),
(20, 1), (20, 2);