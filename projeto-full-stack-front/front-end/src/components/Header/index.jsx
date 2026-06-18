import { Link } from 'react-router-dom';
import './style.css';

export default function Header() {
    return (
        <header className="header">
            <h1>Sistema de Gerenciamento de UsuáriosProjeto Full Stack</h1>

            <nav>
                <Link to = '/'>Inicio</Link>
                <Link to = '/cadastro'>Cadastro </Link>
                <Link to = '/lista-usuarios'>Lista de Usuários</Link>
            </nav>
        </header>
    );
}