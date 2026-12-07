import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../stylo_css/stylo.css';
import type { tpComentario, tpCurtida } from '../../types/feed';
import { alternarCurtida, carregarComentarios } from '../../services/timeline.service';
import { obterUsuarioLogado } from '../../services/usuarios.service';
import Comentarios from '../Comentarios';

interface PostProps {
    postId: number;
    autor: string;
    arroba: string;
    tempo: string;
    conteudo: string;
    totalCurtidas?: number;
    curtidasIniciais?: tpCurtida[];
    totalComentarios?: number;
    comentariosIniciais?: tpComentario[];
}

function Post({
    postId,
    autor,
    arroba,
    tempo,
    conteudo,
    totalCurtidas = 0,
    curtidasIniciais = [],
    totalComentarios = 0,
    comentariosIniciais = [],
}: PostProps) {
    const usuarioLogado = obterUsuarioLogado();

    const [curtido, setCurtido] = useState<boolean>(() =>
        Boolean(usuarioLogado && curtidasIniciais.some((c) => c.usuarioId === usuarioLogado.id)),
    );
    const [quantidadeCurtidas, setQuantidadeCurtidas] = useState<number>(
        Math.max(totalCurtidas, curtidasIniciais.length),
    );
    const [atualizandoCurtida, setAtualizandoCurtida] = useState(false);
    const [erroCurtida, setErroCurtida] = useState('');

    const [mostrarComentarios, setMostrarComentarios] = useState(false);
    const [comentarios, setComentarios] = useState<tpComentario[]>(comentariosIniciais);
    const [quantidadeComentarios, setQuantidadeComentarios] = useState<number>(
        Math.max(totalComentarios, comentariosIniciais.length),
    );
    const [carregandoComentarios, setCarregandoComentarios] = useState(false);

    const handleCurtir = async () => {
        setErroCurtida('');
        const usuario = obterUsuarioLogado();
        if (!usuario) {
            setErroCurtida('Faça login para curtir esta publicação.');
            return;
        }

        setAtualizandoCurtida(true);
        try {
            const res = await alternarCurtida(postId, usuario.id);
            setCurtido(res.curtido);
            setQuantidadeCurtidas(res.totalCurtidas);
        } catch (err) {
            setErroCurtida(err instanceof Error ? err.message : 'Erro ao registrar curtida.');
        } finally {
            setAtualizandoCurtida(false);
        }
    };

    const handleToggleComentarios = async () => {
        const proximoEstado = !mostrarComentarios;
        setMostrarComentarios(proximoEstado);

        if (proximoEstado) {
            setCarregandoComentarios(true);
            try {
                const lista = await carregarComentarios(postId);
                setComentarios(lista);
                setQuantidadeComentarios(lista.length);
            } catch {
                // Mantém lista local caso ocorra falha momentânea
            } finally {
                setCarregandoComentarios(false);
            }
        }
    };

    const handleComentarioAdicionado = (novoComentario: tpComentario) => {
        setComentarios((prev) => [...prev, novoComentario]);
        setQuantidadeComentarios((prev) => prev + 1);
    };

    const handleComentarioRemovido = (comentarioId: number) => {
        setComentarios((prev) => prev.filter((item) => item.id !== comentarioId));
        setQuantidadeComentarios((prev) => Math.max(0, prev - 1));
    };

    return (
        <article className="post-container">
            <div className="post-header">
                <div className="post-avatar">
                    {autor ? autor.charAt(0).toUpperCase() : 'U'}
                </div>

                <div className="post-user">
                    <strong>{autor}</strong>
                    <span>{arroba} · {tempo}</span>
                </div>
            </div>

            <div className="post-content">
                <p>{conteudo}</p>
            </div>

            {erroCurtida && (
                <p className="comentario-erro" style={{ marginBottom: '10px' }} role="alert">
                    {erroCurtida}{' '}
                    {!usuarioLogado && (
                        <Link to="/login" className="comentario-login-link">
                            Ir para Login
                        </Link>
                    )}
                </p>
            )}

            <div className="post-actions">
                <button
                    type="button"
                    className={curtido ? 'btn-acao-ativo' : ''}
                    onClick={handleCurtir}
                    disabled={atualizandoCurtida}
                >
                    {curtido ? '❤️ Curtido' : '♡ Curtir'} ({quantidadeCurtidas})
                </button>
                <button
                    type="button"
                    className={mostrarComentarios ? 'btn-acao-ativo' : ''}
                    onClick={handleToggleComentarios}
                >
                    💬 Comentar ({quantidadeComentarios})
                </button>
            </div>

            {mostrarComentarios && (
                <Comentarios
                    postId={postId}
                    comentarios={comentarios}
                    carregando={carregandoComentarios}
                    onComentarioAdicionado={handleComentarioAdicionado}
                    onComentarioRemovido={handleComentarioRemovido}
                />
            )}
        </article>
    );
}

export default Post;
