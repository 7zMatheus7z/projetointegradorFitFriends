import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../stylo_css/stylo.css';
import { api } from '../../services/api';
import { salvarUsuarioLogado } from '../../services/usuarios.service';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [carregando, setCarregando] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');
        setSucesso('');
        setCarregando(true);

        try {
            const resposta = await api.RealizarLogin({ email: email.trim(), senha });

            if (resposta.usuario) {
                salvarUsuarioLogado(resposta.usuario);
                setSucesso(`Bem-vindo(a), ${resposta.usuario.nome}!`);
                setTimeout(() => navigate('/'), 600);
            } else {
                setErro(resposta.message || 'E-mail ou senha inválidos.');
            }
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao conectar com o servidor.');
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="login-master">
            <div className="login-card">
                <h1>Iniciar Sessão</h1>
                <p>Bem-vindo de volta à plataforma.</p>

                {erro && (
                    <p style={{ color: '#ff6b6b', marginBottom: '12px', fontWeight: 600 }} role="alert">
                        {erro}
                    </p>
                )}
                {sucesso && (
                    <p style={{ color: '#51cf66', marginBottom: '12px', fontWeight: 600 }} role="status">
                        {sucesso}
                    </p>
                )}

                <form className="login-form" onSubmit={handleLogin}>
                    <div className="input-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="O seu endereço de email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Palavra-passe</label>
                        <input
                            type="password"
                            placeholder="A sua palavra-passe secreta"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-entrar" disabled={carregando}>
                        {carregando ? 'ENTRANDO...' : 'ENTRAR'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
