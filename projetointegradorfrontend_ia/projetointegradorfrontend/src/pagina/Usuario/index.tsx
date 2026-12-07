import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../../stylo_css/stylo.css';
import { api } from '../../services/api';
import { atualizarTreino, carregarTreinos, removerTreino, type TreinoItem } from '../../services/treinos.service';
import { obterUsuarioLogado, type UsuarioLogado } from '../../services/usuarios.service';

function Usuario() {
    const [usuario, setUsuario] = useState<UsuarioLogado | null>(() => obterUsuarioLogado());
    const [atividades, setAtividades] = useState<TreinoItem[]>([]);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    const [idEmEdicao, setIdEmEdicao] = useState<string | null>(null);
    const [textoEdicao, setTextoEdicao] = useState<string>('');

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

    return (
        <div className="usuario-container">
            <aside className="usuario-sidebar">
                <div className="usuario-avatar"></div>
                {usuario ? (
                    <>
                        <h2 className="usuario-nome">{usuario.nome}</h2>
                        <p className="usuario-info">
                            {usuario.cidade ? `${usuario.cidade} • ` : ''}
                            {usuario.email}
                        </p>
                        <button type="button" className="btn-editar" onClick={carregarDadosUsuario}>
                            Atualizar Perfil
                        </button>
                    </>
                ) : (
                    <>
                        <h2 className="usuario-nome">Visitante</h2>
                        <p className="usuario-info">Faça login para visualizar seu perfil e atividades.</p>
                        <Link to="/login" className="btn-editar" style={{ textAlign: 'center', display: 'inline-block' }}>
                            Fazer Login
                        </Link>
                    </>
                )}
            </aside>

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
