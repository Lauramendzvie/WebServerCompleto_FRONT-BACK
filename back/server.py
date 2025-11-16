import os
import json
from http.server import SimpleHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlparse 
import mysql.connector
from decimal import Decimal
from datetime import timedelta

banco = {
    'host': 'localhost',
    'user': 'root',
    'password': 'senai',
    'database': 'webserver'
}

def get_db_connection():
    try:
        conn = mysql.connector.connect(**banco)
        return conn
    except mysql.connector.Error as err:
        print(f"Erro ao conectar ao MySQL: {err}")
        return None

caminho_base = os.path.dirname(os.path.abspath(__file__))
arquivo_json = os.path.join(caminho_base, "filmes_db.json") 

def carregar_filmes_db():
    if os.path.exists(arquivo_json):
        with open(arquivo_json, "r", encoding="utf-8") as f:
            try:
                return json.load(f)
            except json.JSONDecodeError:
                return []
    return []

def salvar_filmes_db(filmes):
    with open(arquivo_json, "w", encoding="utf-8") as f:
        json.dump(filmes, f, ensure_ascii=False, indent=4)

class CustomJSONEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, Decimal):
            return float(obj)
        if isinstance(obj, timedelta):
            return str(obj)
        if hasattr(obj, 'isoformat'):
            return obj.isoformat()
        return super().default(obj)

class MyHandler(SimpleHTTPRequestHandler):
    
    def do_GET(self):
        parsed_url = urlparse(self.path)
        path = parsed_url.path 
        
        if path == '/cadastro':
            self.servir_html('cadastro.html')
        
        elif path == '/listarfilmes':
            self.servir_html('listarFilmes.html')
            
        elif path.startswith('/api/filmes'):
            self.get_combined_filmes()
            
        elif path == '/logica.js':
            self.servir_html('logica.js') 
            
        elif path == '/cadastro.js':
            self.servir_html('cadastro.js')
            
        elif path.endswith('.css'):
            self.servir_html(path.lstrip('/'))
            
        else:
            if path == '/':
                self.servir_html('index.html')
            else:
                super().do_GET()


    def get_combined_filmes(self):
        filmes_sql = []
        conn = get_db_connection()
        
        if conn:
            cursor = conn.cursor(dictionary=True)
            query = """
            SELECT 
                f.id_filme, f.titulo, f.orcamento, f.tempo_de_duracao, f.ano, f.poster,
                CONCAT(d.nome, ' ', d.sobrenome) AS diretor,
                p.nome AS pais,
                l.idioma,
                g.tipo AS genero,
                CONCAT(a.nome, ' ', a.sobrenome) AS ator_principal,
                pr.nome AS produtora,
                'sql' AS source 
            FROM filmes f
            LEFT JOIN diretor d ON f.id_diretor = d.id_diretor
            LEFT JOIN pais p ON f.id_pais = p.id_pais
            LEFT JOIN linguagem l ON f.id_linguagem = l.id_linguagem
            LEFT JOIN genero g ON f.id_genero = g.id_genero
            LEFT JOIN ator a ON f.id_ator = a.id_ator
            LEFT JOIN produtora pr ON f.id_produtora = pr.id_produtora;
            """
            try:
                cursor.execute(query)
                filmes_sql = cursor.fetchall()
            except mysql.connector.Error as err:
                print(f"Erro no SQL (get_combined_filmes): {err}")
            finally:
                cursor.close()
                conn.close()
        
        filmes_json_raw = carregar_filmes_db()
        filmes_json = []
        for i, f in enumerate(filmes_json_raw):
            f['source'] = 'json'
            f['index_json'] = i
            filmes_json.append(f)

        filmes_combinados = filmes_sql + filmes_json
        
        self.send_response(200)
        self.send_header('Content-type', 'application/json; charset=utf-8')
        self.end_headers()
        json_output = json.dumps(filmes_combinados, cls=CustomJSONEncoder, ensure_ascii=False)
        self.wfile.write(json_output.encode('utf-8'))

    def servir_html(self, filename):
        content_type = 'text/html; charset=utf-8'
        if filename.endswith('.js'):
            content_type = 'application/javascript; charset=utf-8'
        elif filename.endswith('.css'):
            content_type = 'text/css; charset=utf-8'
        
        try:
            filepath = os.path.join(caminho_base, filename)
            if not os.path.exists(filepath):
                self.send_error(404, f"Arquivo {filename} nao encontrado")
                return

            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            self.send_response(200)
            self.send_header('Content-type', content_type)
            self.end_headers()
            self.wfile.write(content.encode('utf-8'))
        except FileNotFoundError:
            self.send_error(404, f"Arquivo {filename} nao encontrado")
        except Exception as e:
            self.send_error(500, f"Erro ao ler arquivo: {e}")

    def do_POST(self):
        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length).decode('utf-8')
        form = parse_qs(body)
        
        if self.path == '/cadastro':
            self.cadastrar_filme_sql(form)

        elif self.path == '/delete':
            indice = int(form.get('index', [-1])[0])
            filmes_lista = carregar_filmes_db()
            resposta = "Filme nao encontrado."
            if 0 <= indice < len(filmes_lista):
                removido = filmes_lista.pop(indice)
                salvar_filmes_db(filmes_lista)
                resposta = f"Filme '{removido.get('nome', 'N/A')}' deletado!"
            
            self.send_response(200)
            self.send_header("Content-type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(resposta.encode('utf-8'))

        elif self.path == '/edit':
            indice = int(form.get('index', [-1])[0])
            filmes_lista = carregar_filmes_db()
            resposta = "Filme não encontrado."

            if 0 <= indice < len(filmes_lista):
                filmes_lista[indice] = {
                    'nome': form.get('nome', [''])[0],
                    'atores': form.get('atores', [''])[0],
                    'diretor': form.get('diretor', [''])[0],
                    'ano': form.get('ano', [''])[0],
                    'genero': form.get('genero', [''])[0],
                    'produtora': form.get('produtora', [''])[0],
                    'poster': form.get('poster', [''])[0],
                }
                salvar_filmes_db(filmes_lista)
                resposta = "Filme editado com sucesso!"

            self.send_response(200)
            self.send_header("Content-type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(resposta.encode('utf-8'))

    def cadastrar_filme_sql(self, form):
        conn = get_db_connection()
        if not conn:
            self.send_error(500, "Erro de conexao com o banco")
            return
        
        cursor = conn.cursor()
        
        try:
            titulo = form.get('titulo', [None])[0]
            ano = form.get('ano', [None])[0]
            poster = form.get('poster', [None])[0]
            
            tempo_de_duracao = form.get('tempo_de_duracao', [None])[0]
            orcamento = form.get('orcamento', [None])[0]
            pais_nome = form.get('pais', [None])[0]
            idioma_nome = form.get('idioma', [None])[0]

            diretor_nome = form.get('diretor', [None])[0]
            ator_nome = form.get('ator', [None])[0]
            genero_nome = form.get('genero', [None])[0]
            produtora_nome = form.get('produtora', [None])[0]
            
            if not tempo_de_duracao: tempo_de_duracao = None
            if orcamento:
                try: orcamento = float(orcamento)
                except ValueError: orcamento = None
            else:
                orcamento = None
            if not ano: ano = None
            if not poster: poster = None

            cursor.execute("SELECT id_filme FROM filmes WHERE titulo = %s", (titulo,))
            if cursor.fetchone():
                conn.close()
                self.send_response(303)
                self.send_header('Location', '/cadastro?status=duplicado')
                self.end_headers()
                return

            id_diretor = self.get_or_create_person_id(cursor, conn, diretor_nome, 'diretor')
            id_ator = self.get_or_create_person_id(cursor, conn, ator_nome, 'ator')
            id_genero = self.get_or_create_id(cursor, conn, genero_nome, 'genero', 'tipo')
            id_produtora = self.get_or_create_id(cursor, conn, produtora_nome, 'produtora', 'nome')
            id_pais = self.get_or_create_id(cursor, conn, pais_nome, 'pais', 'nome')
            id_linguagem = self.get_or_create_id(cursor, conn, idioma_nome, 'linguagem', 'idioma')
            
            query_insert_filme = """
            INSERT INTO filmes 
            (titulo, ano, poster, id_diretor, id_ator, id_genero, id_produtora, orcamento, tempo_de_duracao, id_pais, id_linguagem)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """
            dados_filme = (
                titulo, ano, poster, id_diretor, id_ator, id_genero, id_produtora,
                orcamento, tempo_de_duracao, id_pais, id_linguagem
            )
            
            cursor.execute(query_insert_filme, dados_filme)
            conn.commit()
            
            self.send_response(303)
            self.send_header('Location', '/listarfilmes?status=sucesso')
            self.end_headers()

        except mysql.connector.Error as err:
            conn.rollback()
            print(f"Erro no SQL (Cadastro): {err}")
            self.send_error(500, f"Erro no SQL: {err}")
        finally:
            cursor.close()
            conn.close()

    def get_or_create_id(self, cursor, conn, nome_valor, tabela, nome_col):
        if not nome_valor:
            return None
        
        cursor.execute(f"SELECT id_{tabela} FROM {tabela} WHERE {nome_col} = %s", (nome_valor,))
        resultado = cursor.fetchone()
        
        if resultado:
            return resultado[0] 
        else:
            cursor.execute(f"INSERT INTO {tabela} ({nome_col}) VALUES (%s)", (nome_valor,))
            conn.commit()
            return cursor.lastrowid

    def get_or_create_person_id(self, cursor, conn, nome_completo, tabela):
        if not nome_completo:
            return None
            
        partes_nome = nome_completo.split(' ', 1)
        nome = partes_nome[0]
        sobrenome = partes_nome[1] if len(partes_nome) > 1 else ''
        
        cursor.execute(f"SELECT id_{tabela} FROM {tabela} WHERE nome = %s AND sobrenome = %s", (nome, sobrenome))
        resultado = cursor.fetchone()
        
        if resultado:
            return resultado[0]
        else:
            cursor.execute(f"INSERT INTO {tabela} (nome, sobrenome) VALUES (%s, %s)", (nome, sobrenome))
            conn.commit()
            return cursor.lastrowid

def main():
    server_address = ('', 8000)
    httpd = HTTPServer(server_address, MyHandler)
    print("Servidor rodando em http://localhost:8000")
    httpd.serve_forever()

if __name__ == '__main__':
    main()

