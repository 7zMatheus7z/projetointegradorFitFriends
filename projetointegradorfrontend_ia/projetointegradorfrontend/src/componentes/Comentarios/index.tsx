import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { tpComentario } from '../../types/feed';
import { criarComentario, removerComentario } from '../../services/timeline.service';
import { obterUsuarioLogado } from '../../services/usuarios.service';

interface ComentariosProps {
    postId: number;
    comentarios: tpComentario[];
    carregando: boolean;
    onComentarioAdicionado: (comentario: tpComentario) => void;
    onComentarioRemovido: (comentarioId: number) => void;
}

function formatarDataComentario(dataIso: string) {
    if (!dataIso) return 'agora';
    const data = new Date(dataIso);
    if (Number.isNaN(data.getTime())) return 'agora';
    return data.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    });
}

function Comentarios({
    postId,
    comentarios,
    carregando,
    onComentarioAdicionado,
    onComentarioRemovido,
}: ComentariosProps) {
    const [texto, setTexto] = useState('');
    const [erro, setErro] = useState('');
    const [enviando, setEnviando] = useState(false);

    const usuarioLogado = obterUsuarioLogado();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');

        if (!texto.trim()) {
            setErro('Escreva um comentário antes de enviar.');
            return;
        }

        if (!usuarioLogado) {
            setErro('Faça login para comentar nesta publicação.');
            return;
        }

        setEnviando(true);
        try {
            const novo = await criarComentario(postId, usuarioLogado.id, texto.trim());
            onComentarioAdicionado(novo);
            setTexto('');
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao enviar comentário.');
        } finally {
            setEnviando(false);
        }
    };

    const handleRemover = async (comentarioId: number) => {
        setErro('');
        try {
            await removerComentario(postId, comentarioId);
            onComentarioRemovido(comentarioId);
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao remover comentário.');
        }
    };

    return (
        <div className="comentarios-box">
            {erro && (
                <p className="comentario-erro" role="alert">
                    {erro}{' '}
                    {!usuarioLogado && (
                        <Link to="/login" className="comentario-login-link">
                            Ir para Login
                        </Link>
                    )}
                </p>
            )}

            <form className="comentario-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="comentario-input"
                    placeholder={
                        usuarioLogado
                            ? 'Escreva um comentário...'
                            : 'Faça login para comentar...'
                    }
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    maxLength={500}
                    disabled={enviando}
                />
                <button type="submit" className="btn-comentar-enviar" disabled={enviando}>
                    {enviando ? 'Enviando...' : 'Comentar'}
                </button>
            </form>

            <div className="comentarios-lista">
                {carregando ? (
                    <p className="comentario-vazio">Carregando comentários...</p>
                ) : comentarios.length === 0 ? (
                    <p className="comentario-vazio">Nenhum comentário ainda. Seja o primeiro!</p>
                ) : (
                    comentarios.map((item) => (
                        <div className="comentario-item" key={item.id}>
                            <div className="comentario-avatar">
                                {item.autor ? item.autor.charAt(0).toUpperCase() : 'U'}
                            </div>
                            <div className="comentario-corpo">
                                <div className="comentario-cabecalho">
                                    <strong>{item.autor}</strong>
                                    <span>{formatarDataComentario(item.data)}</span>
                                </div>
                                <p>{item.conteudo}</p>
                            </div>
                            {usuarioLogado?.id === item.usuarioId && (
                                <button
                                    type="button"
                                    className="btn-excluir-comentario"
                                    onClick={() => handleRemover(item.id)}
                                    title="Excluir comentário"
                                    aria-label="Excluir comentário"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Comentarios;
