import type { tpComentario, tpCurtida, tpFeed } from '../types/feed';
import { api } from './api';

export const carregarFeed = async (): Promise<tpFeed[]> => {
    const dados = await api.CarregarPosts();
    return Array.isArray(dados) ? dados : [dados];
};

export const criarPostagem = async (usuarioId: string, conteudo: string): Promise<tpFeed> => {
    return api.CriarPost({ usuarioId, conteudo });
};

export const carregarComentarios = async (postId: number): Promise<tpComentario[]> => {
    const dados = await api.CarregarComentarios(postId);
    return Array.isArray(dados) ? dados : [];
};

export const criarComentario = async (
    postId: number,
    usuarioId: string,
    conteudo: string,
): Promise<tpComentario> => {
    return api.CriarComentario(postId, { usuarioId, conteudo });
};

export const removerComentario = async (postId: number, comentarioId: number): Promise<void> => {
    return api.RemoverComentario(postId, comentarioId);
};

export const carregarCurtidas = async (postId: number): Promise<tpCurtida[]> => {
    const dados = await api.CarregarCurtidas(postId);
    return Array.isArray(dados) ? dados : [];
};

export const alternarCurtida = async (postId: number, usuarioId: string) => {
    return api.AlternarCurtida(postId, usuarioId);
};
