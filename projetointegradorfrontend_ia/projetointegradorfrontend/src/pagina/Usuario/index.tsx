import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../../stylo_css/stylo.css';
import { api } from '../../services/api';
import {
    atualizarTreino,
    carregarTreinos,
    removerTreino,
    type TreinoItem,
} from '../../services/treinos.service';
import { obterUsuarioLogado, type UsuarioLogado } from '../../services/usuarios.service';

const OPCOES_AVATAR = [
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Felix',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Aneka',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Zoe',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Leo',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Maya',
    'https://api.dicebear.com/9.x/avataaars/svg?seed=Lucas',
];

function Usuario() {
    const [usuario, setUsuario] = useState<UsuarioLogado | null>(() => obterUsuarioLogado());
    const [atividades, setAtividades] = useState<TreinoItem[]>([]);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    // Estados para controle da edição de treinos
    const [idEmEdicao, setIdEmEdicao] = useState<string | null>(null);
    const [textoEdicao, setTextoEdicao] = useState<string>('');

    // Estados para o Avatar e Modal de Edição de Perfil
    const [avatarAtual, setAvatarAtual] = useState<string>(() => {
        return localStorage.getItem('avatarUsuario') || OPCOES_AVATAR[0];
    });
    const [avatarSelecionado, setAvatarSelecionado] = useState<string>(OPCOES_AVATAR[0]);
    const [editandoPerfil, setEditandoPerfil] = useState(false);

    useEffect(() => {
        carregarDadosUsuario();
    }, []);

    const carregarDadosUsuario = async () => {
        const logado = obterUsuarioLogado();
        setUsuario(logado);
        if (!logado) return;

        setErro('');
        setCarregando(true);
        try {
            const [resUsuario, listaTreinos] = await Promise.all([
                api.BuscarUsuarioPorId(logado.id),
                carregarTreinos(logado.id),
            ]);

            if (resUsuario.usuario) {
                setUsuario(resUsuario.usuario);
            }
            setAtividades(listaTreinos);
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao carregar dados do perfil.');
        } finally {
            setCarregando(false);
        }
    };

    const handleExcluir = async (id: string) => {
        setErro('');
        try {
            await removerTreino(id);
            setAtividades((prev) => prev.filter((item) => item.id !== id));
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao excluir atividade.');
        }
    };

    const handleIniciarEdicao = (item: TreinoItem) => {
        setIdEmEdicao(item.id);
        setTextoEdicao(item.descricao);
    };

    const handleSalvarEdicao = async (id: string) => {
        if (!textoEdicao.trim()) {
            setErro('A descrição não pode ficar vazia.');
            return;
        }

        setErro('');
        try {
            const atualizado = await atualizarTreino(id, { descricao: textoEdicao.trim() });
            setAtividades((prev) => prev.map((item) => (item.id === id ? atualizado : item)));
            setIdEmEdicao(null);
            setTextoEdicao('');
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao atualizar atividade.');
        }
    };

    const handleCancelarEdicao = () => {
        setIdEmEdicao(null);
        setTextoEdicao('');
    };

    function handleAbrirEdicaoPerfil() {
        setAvatarSelecionado(avatarAtual);
        setEditandoPerfil(true);
    }

    function handleSalvarAvatar() {
        setAvatarAtual(avatarSelecionado);
        localStorage.setItem('avatarUsuario', avatarSelecionado);
        setEditandoPerfil(false);
    }

    return (
        <div className="usuario-container">
            {/* Coluna da Esquerda - Perfil */}
            <aside className="usuario-sidebar">
                <img
                    src={avatarAtual}
                    alt={usuario ? `Foto de perfil de ${usuario.nome}` : 'Foto de perfil'}
                    className="usuario-avatar"
                />
                {usuario ? (
                    <>
                        <h2 className="usuario-nome">{usuario.nome}</h2>
                        <p className="usuario-info">
                            {usuario.cidade ? `${usuario.cidade} • ` : ''}
                            {usuario.email}
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <button type="button" className="btn-editar" onClick={handleAbrirEdicaoPerfil}>
                                Editar Avatar
                            </button>
                            <button type="button" className="btn-editar" onClick={carregarDadosUsuario}>
                                Atualizar Perfil
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <h2 className="usuario-nome">Visitante</h2>
                        <p className="usuario-info">Faça login para visualizar seu perfil e atividades.</p>
                        <Link
                            to="/login"
                            className="btn-editar"
                            style={{ textAlign: 'center', display: 'inline-block' }}
                        >
                            Fazer Login
                        </Link>
                    </>
                )}

                {editandoPerfil && (
                    <div className="modal-editar-avatar">
                        <h3>Escolha seu avatar</h3>

                        <div className="grade-avatares">
                            {OPCOES_AVATAR.map((url, index) => (
                                <img
                                    key={url}
                                    src={url}
                                    alt={`Opção de avatar ${index + 1}`}
                                    onClick={() => setAvatarSelecionado(url)}
                                    className={
                                        avatarSelecionado === url
                                            ? 'avatar-opcao selecionado'
                                            : 'avatar-opcao'
                                    }
                                />
                            ))}
                        </div>

                        <div className="modal-acoes">
                            <button type="button" onClick={() => setEditandoPerfil(false)}>
                                Cancelar
                            </button>
                            <button type="button" onClick={handleSalvarAvatar} className="btn-salvar">
                                Salvar
                            </button>
                        </div>
                    </div>
                )}
            </aside>

            {/* Coluna da Direita - Atividades */}
            <main className="usuario-conteudo">
                <h2 className="conteudo-titulo">Resumo de Atividades</h2>

                {erro && (
                    <p style={{ color: '#ff6b6b', marginBottom: '12px', fontWeight: 600 }} role="alert">
                        {erro}
                    </p>
                )}

                <div className="lista-atividades">
                    {carregando ? (
                        <p style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Carregando atividades...</p>
                    ) : atividades.length === 0 ? (
                        <p style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Nenhum treino registrado ainda.</p>
                    ) : (
                        atividades.map((item) => (
                            <div className="atividade-item" key={item.id}>
                                {idEmEdicao === item.id ? (
                                    <div className="atividade-edicao-container">
                                        <span className="atividade-nome">{item.titulo}</span>
                                        <textarea
                                            className="input-edicao-atividade"
                                            value={textoEdicao}
                                            onChange={(e) => setTextoEdicao(e.target.value)}
                                            rows={2}
                                        />
                                        <div className="botoes-acoes-edicao">
                                            <button
                                                type="button"
                                                className="btn-salvar-mini"
                                                onClick={() => handleSalvarEdicao(item.id)}
                                            >
                                                Salvar
                                            </button>
                                            <button
                                                type="button"
                                                className="btn-cancelar-mini"
                                                onClick={handleCancelarEdicao}
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="atividade-info-box">
                                            <span className="atividade-nome">{item.titulo}</span>
                                            <p className="atividade-descricao">
                                                {item.descricao} •{' '}
                                                <small>{new Date(item.dataCriacao).toLocaleDateString('pt-BR')}</small>
                                            </p>
                                        </div>

                                        <div className="atividade-acoes">
                                            <button
                                                type="button"
                                                className="btn-acao-icone btn-editar-atividade"
                                                onClick={() => handleIniciarEdicao(item)}
                                                title="Editar atividade"
                                            >
                                                ✏️
                                            </button>
                                            <button
                                                type="button"
                                                className="btn-acao-icone btn-excluir-atividade"
                                                onClick={() => handleExcluir(item.id)}
                                                title="Excluir atividade"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}

export default Usuario;
