🎬 Plataforma de Streaming -STAR

Este projeto é uma simulação de uma plataforma de streaming de filmes e séries, construída com foco em uma experiência de usuário rica e um painel de administração robusto para gerenciamento de conteúdo.

Recursos da Área do Usuário

Autenticação: Telas de Cadastro e Login.

Home Page: Exibição dinâmica de filmes em carrosséis organizados por categorias (Ex: "Continue Assistindo", "Lançamentos", "Em Alta", "Mais Assistidos").

Visualização de Detalhes: Modais de "Ver Mais" que apresentam informações completas sobre o filme, incluindo sinopse, gêneros, idiomas e rating.

Player de Vídeo: Tela dedicada para a reprodução do conteúdo (/filme1).

Perfil: Área para o usuário visualizar suas informações.

Recursos do Painel Administrativo

O painel administrativo é o hub de gerenciamento de conteúdo, acessível apenas por usuários com a permissão adequada.

Dashboard: Visão geral dos filmes (similar à Home do usuário, mas com a Navbar de Admin).

CRUD de Filmes: Telas dedicadas para:

Adicionar Filme: Inserção de novos títulos com todos os metadados.

Editar Filme: Modificação de informações de títulos existentes.

Excluir Filme: Remoção de filmes da plataforma.

Perfil Admin: Área para o administrador gerenciar suas credenciais.

🔑 Acesso e Gerenciamento de Usuários

Acesso ao Administrador

Para acessar a área de administração e gerenciar o conteúdo da plataforma, utilize as seguintes credenciais:

Usuário

E-mail

Senha

Administrador

admin@admin.com

142536

Criação de Novos Usuários

É possível realizar o cadastro de novos usuários através da tela de Cadastro (Sign Up).

⚠️ ATENÇÃO:
No ambiente de desenvolvimento atual, a criação de um novo usuário através da tela de Cadastro irá substituir (apagar) o usuário anterior que estava salvo no localStorage ou na sessão. Portanto, ao criar um novo usuário comum, as credenciais do administrador serão perdidas até que você as insira novamente.

⚙️ Tecnologias Utilizadas

Este projeto foi construído usando:

React+Vite

JavaScript

HTML & CSS (Para a estilização e estrutura)