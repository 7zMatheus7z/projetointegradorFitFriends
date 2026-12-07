import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../stylo_css/stylo.css';
import { api } from '../../services/api';

function Cadastro() {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [idade, setIdade] = useState('');
    const [cidade, setCidade] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [senha, setSenha] = useState('');
    const [endereco, setEndereco] = useState('');
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [carregando, setCarregando] = useState(false);

    const handleCadastro = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');
        setSucesso('');
        setCarregando(true);

        try {
            const resposta = await api.CadastrarUsuario({
                nome: nome.trim(),
                idade: Number(idade),
                cidade: cidade.trim(),
                email: email.trim(),
                telefone: telefone.trim(),
                senha,
                endereco: endereco.trim() || undefined,
            });

            if (resposta.id) {
                setSucesso(`Conta criada com sucesso para ${nome}! Redirecionando para o login...`);
                setNome('');
                setIdade('');
                setCidade('');
                setEmail('');
                setTelefone('');
                setSenha('');
                setEndereco('');
                setTimeout(() => navigate('/login'), 1000);
            } else {
                setErro(resposta.message || 'Não foi possível concluir o cadastro.');
            }
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao conectar com o servidor.');
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="cadastro-master">
            <div className="cadastro-card">
                <h1>Criar Conta</h1>
                <p>Registe-se para começar a usar a plataforma.</p>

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

                <form className="cadastro-form" onSubmit={handleCadastro}>
                    <div className="input-group">
                        <label>Nome</label>
                        <input
                            type="text"
                            placeholder="O seu nome completo"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Idade</label>
                        <input
                            type="number"
                            min={1}
                            placeholder="A sua idade"
                            value={idade}
                            onChange={(e) => setIdade(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Cidade</label>
                        <input
                            type="text"
                            placeholder="Qual a sua cidade"
                            value={cidade}
                            onChange={(e) => setCidade(e.target.value)}
                            required
                        />
                    </div>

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
                        <label>Telefone</label>
                        <input
                            type="tel"
                            placeholder="O seu telefone"
                            value={telefone}
                            onChange={(e) => setTelefone(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Senha</label>
                        <input
                            type="password"
                            placeholder="Crie uma palavra-passe segura (mín. 6 caracteres)"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            minLength={6}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Endereço</label>
                        <input
                            type="text"
                            placeholder="O seu endereço"
                            value={endereco}
                            onChange={(e) => setEndereco(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn-cadastrar" disabled={carregando}>
                        {carregando ? 'REGISTRANDO...' : 'REGISTRAR'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Cadastro;
