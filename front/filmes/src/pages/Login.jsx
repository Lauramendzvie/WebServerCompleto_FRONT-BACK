import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Logo from '../../public/logo.svg';
import './login.css';

export default function Login(){
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    function handleLogin(e){
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const userFound = users.find(
            (u) => u.email === email && u.senha === senha
        );

        if(!userFound){
            alert("Email ou senha incorretos!");
            return;
        }

        localStorage.setItem("userLogged", JSON.stringify(userFound));

        if (userFound.tipo === "admin"){
            navigate("/admin");
        }else{
            navigate("/home");
        }
    }

    return(
        <main className='bodyLogin'>
            <figure className='logoLogin'>
                <img src={Logo} alt="" />
            </figure>

            <form onSubmit={handleLogin} className='formLogin'>
                <h1 className='tituloLogin'>LOGIN</h1>

                <label className='labelLogin'>EMAIL:</label>
                <input 
                    onChange={(e) => setEmail(e.target.value)} 
                    className='inputLogin' 
                    type="text"
                />

                <label className='labelLogin'>SENHA:</label>
                <input 
                    onChange={(e) => setSenha(e.target.value)} 
                    className='inputLogin' 
                    type="password"
                />

                <button type="submit" className='botaoLogin'>LOGAR</button>

                <Link to="/cadastro">
                    <h4 className='linkCadastro'>Não tem conta? Cadastre-se já!</h4>
                </Link>
            </form>

        </main>
    );
}
