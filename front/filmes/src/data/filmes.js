import f1 from '../assets/bighero.png';
import f2 from '../assets/blackwidow.png';
import f3 from '../assets/coraline.png';
import f4 from '../assets/deadpool.png';
import f5 from '../assets/guardians.png';
import f6 from '../assets/harry.png';
import f7 from '../assets/homealone.png';
import f8 from '../assets/hp.png';
import f9 from '../assets/interstellar.png';
import f10 from '../assets/pirates.png';
import f11 from '../assets/showman.png';
import f12 from '../assets/spider.png';
import f13 from '../assets/spider2.png';
import f14 from '../assets/spider3.png';
import f15 from '../assets/topgun.png';
import f16 from '../assets/walle.png'; 

// --- DADOS COMPLETOS DE TODOS OS FILMES ---
export const todosOsFilmes = [
    // Filme de Capa Principal (ID 1, usado como exemplo no botão 'VER MAIS')
    { 
      id: 1, 
      nome: "O MUNDO DE MARI", 
      posterUrl: f1, 
      fundoUrl: f6, // Usando uma imagem de fundo de exemplo
      rating: 4.8, 
      descricao: "Conheça a história da pimpolha Mariany nesta série incrível que mergulha em um mundo de fantasia e romances inesperados e cheios de obstáculos que nossa Mariany terá que enfrentar bravamente! Com efeitos visuais de tirar o fôlego e uma trilha sonora memorável.", 
      generos: "Ação / Fantasia / Romance",
      idiomas: ["PT / BR", "PT / PT", "EN / USA"]
    },
    // Demais filmes (Adicione campos de detalhes para todos os 16 filmes)
    { id: 2, nome: "Top Gun", posterUrl: f15, fundoUrl: f15, rating: 5, descricao: "Filme clássico de caças e ação no ar.", generos: "Ação / Militar", idiomas: ["EN / USA", "PT / BR"] },
    { id: 3, nome: "Greatest Showman", posterUrl: f11, fundoUrl: f11, rating: 5, descricao: "Musical inspirador sobre o nascimento do show business.", generos: "Musical / Drama", idiomas: ["EN / USA"] },
    { id: 4, nome: "Interstellar", posterUrl: f9, fundoUrl: f9, rating: 4, descricao: "Viagem épica no espaço em busca de um novo lar para a humanidade.", generos: "Ficção Científica / Drama", idiomas: ["EN / USA", "PT / BR"] },
    { id: 5, nome: "Home Alone", posterUrl: f7, fundoUrl: f7, rating: 5, descricao: "Clássico natalino sobre um garoto que defende sua casa.", generos: "Comédia / Família", idiomas: ["EN / USA", "PT / BR"] },
    { id: 6, nome: "Harry Potter", posterUrl: f8, fundoUrl: f8, rating: 5, descricao: "Aventura mágica no mundo dos bruxos.", generos: "Fantasia / Aventura", idiomas: ["EN / USA", "PT / BR", "ESPANHOL"] },
    { id: 7, nome: "Homem Aranha", posterUrl: f12, fundoUrl: f12, rating: 5, descricao: "O amigão da vizinhança entra em ação.", generos: "Ação / Herói", idiomas: ["EN / USA", "PT / BR"] },
    { id: 8, nome: "Walle", posterUrl: f16, fundoUrl: f16, rating: 4, descricao: "Animação futurista e emocionante.", generos: "Ficção Científica / Animação", idiomas: ["PT / BR"] },
    { id: 9, nome: "Avenders", posterUrl: f5, fundoUrl: f5, rating: 5, descricao: "Os heróis mais poderosos da Terra se unem.", generos: "Ação / Herói", idiomas: ["EN / USA", "PT / BR"] },
    { id: 10, nome: "Big Hero", posterUrl: f1, fundoUrl: f1, rating: 5, descricao: "Um jovem gênio da robótica forma uma equipe de heróis.", generos: "Animação / Ação", idiomas: ["PT / BR"] },
    { id: 11, nome: "Coraline", posterUrl: f3, fundoUrl: f3, rating: 5, descricao: "Uma aventura sombria e fascinante em um mundo paralelo.", generos: "Fantasia / Terror", idiomas: ["PT / BR", "EN / USA"] },
    { id: 12, nome: "Homem Aranha1", posterUrl: f14, fundoUrl: f14, rating: 4, descricao: "Primeira aventura do Aranha em seu novo traje.", generos: "Ação / Herói", idiomas: ["EN / USA", "PT / BR"] },
    { id: 13, nome: "Piratas", posterUrl: f10, fundoUrl: f10, rating: 5, descricao: "Aventuras em alto mar com piratas excêntricos.", generos: "Aventura / Fantasia", idiomas: ["EN / USA", "PT / BR"] },
    { id: 14, nome: "Deadpool", posterUrl: f4, fundoUrl: f4, rating: 5, descricao: "O mercenário tagarela em sua missão de vingança.", generos: "Ação / Comédia", idiomas: ["EN / USA", "PT / BR"] },
    { id: 15, nome: "Viuva Negra", posterUrl: f2, fundoUrl: f2, rating: 4, descricao: "Natasha Romanoff confronta seu passado.", generos: "Ação / Espionagem", idiomas: ["EN / USA", "PT / BR"] },
    { id: 16, nome: "Homem Aranha2", posterUrl: f13, fundoUrl: f13, rating: 5, descricao: "O Aranha precisa lidar com novas ameaças.", generos: "Ação / Herói", idiomas: ["EN / USA", "PT / BR"] },
];

// --- DADOS PARA OS CARROSSÉIS (usando os IDs) ---
export const dadosCarrossel = [
  {
    titulo: "CONTINUE ASSISTINDO",
    id: "continue",
    filmes: [
      todosOsFilmes.find(f => f.id === 2), 
      todosOsFilmes.find(f => f.id === 3), 
      todosOsFilmes.find(f => f.id === 4), 
      todosOsFilmes.find(f => f.id === 5), 
    ],
  },
  {
    titulo: "LANÇAMENTOS",
    id: "lancamentos",
    filmes: [
      todosOsFilmes.find(f => f.id === 6), 
      todosOsFilmes.find(f => f.id === 7), 
      todosOsFilmes.find(f => f.id === 8), 
      todosOsFilmes.find(f => f.id === 9), 
    ],
  },
  {
    titulo: "EM ALTA",
    id: "alta",
    filmes: [
      todosOsFilmes.find(f => f.id === 10), 
      todosOsFilmes.find(f => f.id === 6), 
      todosOsFilmes.find(f => f.id === 12), 
      todosOsFilmes.find(f => f.id === 11), 
    ],
  },
  {
    titulo: "MAIS ASSISTIDOS",
    id: "maisAssistidos",
    filmes: [
      todosOsFilmes.find(f => f.id === 13), 
      todosOsFilmes.find(f => f.id === 14), 
      todosOsFilmes.find(f => f.id === 15), 
      todosOsFilmes.find(f => f.id === 16), 
    ],
  },
];