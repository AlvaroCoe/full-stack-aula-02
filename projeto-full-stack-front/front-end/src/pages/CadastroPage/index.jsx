import { toast } from 'react-toastify';
import './style.css';
import { useState } from 'react';
import api from '../../services/api';

export default function CadastroPage() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [estaEnviando, setEstaEnviando] = useState(false);

    function limparCampoDoFormulario() {
        setNome('');
        setEmail('');
        setSenha('');
    }

    async function enviarFormulario (event) {
        event.preventDefault();
        
        // 🌟 MUDANÇA 1: Garante que nenhum elemento pai interfira na ação do formulário
        event.stopPropagation();
        
        setEstaEnviando(true);

        const dadosDoFormulario = {nome, email, senha};

        try {
            await api.post('/usuarios', dadosDoFormulario);

            // Se der certo
            toast.success("Usuário cadastrado com sucesso!");
            
            // Limpa os campos após a mensagem ser disparada
            limparCampoDoFormulario();
        } catch (erro) {
            // Se der errado
            const mensagemDoServidor = erro?.response?.data?.mensagem || 'Ocorreu um erro inesperado. Tente novamente mais tarde.';
            toast.error(mensagemDoServidor);
        } finally {
            setEstaEnviando(false);
        }
    }

    return (
        <div className="cadastro-page">
            <form onSubmit={enviarFormulario}>
                <div className='grupo-form'>
                    <label htmlFor="campo-nome">Nome:</label>
                    <input
                        id="campo-nome"
                        type="text"
                        placeholder='Ex.: Maria Silva'
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required // 🌟 DICA extra: evita enviar campos vazios
                    />
                </div>
                <div className='grupo-form'>
                    <label htmlFor="campo-email">Email:</label>
                    <input
                        id="campo-email"
                        type="email"
                        placeholder='Ex.: maria.silva@example.com'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className='grupo-form'>
                    <label htmlFor="campo-senha">Senha:</label>
                    <input
                        id="campo-senha"
                        type="password"
                        placeholder='Ex.: 123456'
                        value={senha}
                        onChange={(e) => setSenha(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" disabled={estaEnviando}>
                    {estaEnviando ? 'Cadastrando...' : 'Cadastrar'}
                </button>
            </form>
        </div>
    );
}