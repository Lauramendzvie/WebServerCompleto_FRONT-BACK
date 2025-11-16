import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';
import Logo from '../../public/logo.svg';
import './cadastro.css';

export default function Cadastro() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nome: "",
        cpf: "",
        email: "",
        senha: "",
        confirmar: ""
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!form.nome || !form.cpf || !form.email || !form.senha) {
            alert("Preencha todos os campos!");
            return;
        }

        if (form.senha !== form.confirmar) {
            alert("As senhas não coincidem!");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const tipo = form.email === "admin@admin.com" ? "admin" : "usuario";

        users.push({
            nome: form.nome,
            cpf: form.cpf,
            email: form.email,
            senha: form.senha,
            tipo
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Cadastro realizado com sucesso!");
        navigate("/login");
    }

    return (
        <main className='bodyCadastro'>
            <figure className='logoCadastro'>
                <img src={Logo} alt="" />
            </figure>

            <form onSubmit={handleSubmit} className='formCadastro'>
                <h1 className='tituloCadastro'>CADASTRO</h1>

                <label className='labelCadastro'>NOME USUARIO:</label>
                <input name="nome" onChange={handleChange} className='inputCadastro' type="text"/>

                <label className='labelCadastro'>CPF:</label>
                <input name="cpf" onChange={handleChange} className='inputCadastro' type="text"/>

                <label className='labelCadastro'>EMAIL:</label>
                <input name="email" onChange={handleChange} className='inputCadastro' type="text"/>

                <label className='labelCadastro'>SENHA:</label>
                <input name="senha" onChange={handleChange} className='inputCadastro' type="password"/>

                <label className='labelCadastro'>CONFIRME SUA SENHA:</label>
                <input name="confirmar" onChange={handleChange} className='inputCadastro' type="password"/>

                <button type="submit" className='botaoCadastro'>CADASTRAR</button>
                <Link to="/login"><h4 className='linkLogin'>Já tem conta? Clique aqui!</h4></Link>
            </form>

        </main>
    );
}
