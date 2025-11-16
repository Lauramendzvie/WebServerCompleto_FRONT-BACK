async function carregarFilmesDaAPI() {
    let container = document.getElementById("tabela-corpo-filmes");
    try {
        const resposta = await fetch("/api/filmes");
        if (!resposta.ok) {
            const erroTexto = await resposta.text();
            throw new Error(`Erro do servidor (HTTP ${resposta.status}): ${erroTexto}`);
        }
        
        const filmes = await resposta.json();
        
        container.innerHTML = ""; 

        if (!filmes || filmes.length === 0) {
            container.innerHTML = `<tr><td colspan="12">Não há filmes cadastrados.</td></tr>`;
            return;
        }

        const formatarDinheiro = (valor) => {
            if (valor === null || valor === undefined) return 'N/A';
            return parseFloat(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        };

        filmes.forEach((f, index) => { 
            const linha = document.createElement("tr");
            
            linha.className = f.source === 'sql' ? 'sql-entry' : 'json-entry';

            const titulo = f.source === 'sql' ? (f.titulo || 'N/A') : (f.nome || 'N/A');
            const diretor = f.source === 'sql' ? (f.diretor || 'N/A') : (f.diretor || 'N/A');
            const ano = f.source === 'sql' ? (f.ano || 'N/A') : (f.ano || 'N/A');
            const genero = f.source === 'sql' ? (f.genero || 'N/A') : (f.genero || 'N/A');
            const produtora = f.source === 'sql' ? (f.produtora || 'N/A') : (f.produtora || 'N/A');
            const ator_principal = f.source === 'sql' ? (f.ator_principal || 'N/A') : (f.atores || 'N/A');
            
            const orcamento = f.source === 'sql' ? formatarDinheiro(f.orcamento) : 'N/A (JSON)';
            const tempo_de_duracao = f.source === 'sql' ? (f.tempo_de_duracao || 'N/A') : 'N/A (JSON)';
            const pais = f.source === 'sql' ? (f.pais || 'N/A') : 'N/A (JSON)';
            const idioma = f.source === 'sql' ? (f.idioma || 'N/A') : 'N/A (JSON)';
            
            const poster = f.poster || 'https://placehold.co/60x90/e0f2e9/1a3d1a?text=N/A';

            
            const indexParaBotao = f.index_json !== undefined ? f.index_json : index;

    
            let botoesAcao = `
                <button onclick="editarFilmePeloIndice(${indexParaBotao})">Editar</button>
                <button onclick="deletarFilmePeloIndice(${indexParaBotao})">Excluir</button>
            `;
            
            linha.innerHTML = `
                <td><img src="${poster}" alt="Poster" style="width: 60px; height: auto;"></td>
                <td>${titulo}</td>
                <td>${orcamento}</td>
                <td>${tempo_de_duracao}</td>
                <td>${ano}</td>
                <td>${diretor}</td>
                <td>${pais}</td>
                <td>${idioma}</td>
                <td>${genero}</td>
                <td>${ator_principal}</td>
                <td>${produtora}</td>
                <td>${botoesAcao}</td>
            `;
            container.appendChild(linha);
        });
    } catch (erro) {
        console.error("Erro ao carregar filmes:", erro);
        container.innerHTML = `<tr><td colspan="12">Erro ao carregar os filmes. Verifique o console. <br><small>${erro.message}</small></td></tr>`;
    }
}

async function deletarFilmePeloIndice(index) {
    
    if (!confirm("Tem certeza que deseja excluir este filme?")) return;

    try {
        const resposta = await fetch("/delete", { 
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: `index=${index}`
        });
        
        const textoResposta = await resposta.text();
        alert(textoResposta); 
        
        if (resposta.ok && !textoResposta.includes("nao encontrado")) {
            carregarFilmesDaAPI(); 
        }
    } catch(error) {
        console.error("Erro ao deletar:", error);
        alert("Não foi possível deletar o filme."); 
    }
}

async function editarFilmePeloIndice(index) {
    try {
        const respostaFilmes = await fetch("/api/filmes");
        const filmes = await respostaFilmes.json();
        
        
        const filmeJson = filmes.find(f => f.source === 'json' && f.index_json === index);
        
        if (!filmeJson) {
            alert("Erro: Este filme não pode ser editado.");
            return;
        }

        
        const novoNome = prompt("Nome do filme:", filmeJson.nome || '') || filmeJson.nome;
        const novosAtores = prompt("Atores:", filmeJson.atores || '') || filmeJson.atores;
        const novoDiretor = prompt("Diretor:", filmeJson.diretor || '') || filmeJson.diretor;
        const novoAno = prompt("Ano:", filmeJson.ano || '') || filmeJson.ano;
        const novoGenero = prompt("Gênero:", filmeJson.genero || '') || filmeJson.genero;
        const novaProdutora = prompt("Produtora:", filmeJson.produtora || '') || filmeJson.produtora;
        const novoPoster = prompt("Poster (URL):", filmeJson.poster || '') || filmeJson.poster;


        const params = new URLSearchParams({
            index: index,
            nome: novoNome,
            atores: novosAtores,
            diretor: novoDiretor,
            ano: novoAno,
            genero: novoGenero,
            produtora: novaProdutora,
            poster: novoPoster

        });

        const resp = await fetch("/edit", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: params.toString()
        });
        
        const textoResposta = await resp.text();
        alert(textoResposta); 

        if (resp.ok) {
            carregarFilmesDaAPI(); 
        }
    } catch(error) {
        console.error("Erro ao editar:", error);
        alert("Não foi possível editar o filme.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    carregarFilmesDaAPI();
    
    const params = new URLSearchParams(window.location.search);
    if (params.get('status') === 'sucesso') {
        alert("Filme cadastrado no banco de dados com sucesso!");
        history.replaceState(null, '', '/listarfilmes');
    }
});

