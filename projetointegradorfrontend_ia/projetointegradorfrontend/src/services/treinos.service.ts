import { api } from './api';

export interface TreinoItem {
    id: string;
    titulo: string;
    descricao: string;
    dataCriacao: string;
    usuario?: {
        id: string;
        nome: string;
        email: string;
    };
}

export const carregarTreinos = async (usuarioId?: string): Promise<TreinoItem[]> => {
    return api.CarregarTreinos(usuarioId);
};

export const cadastrarTreino = async (dados: {
    titulo: string;
    descricao: string;
    usuarioId: string;
}): Promise<TreinoItem> => {
    return api.CadastrarTreino(dados);
};

export const atualizarTreino = async (
    id: string,
    dados: { titulo?: string; descricao?: string },
): Promise<TreinoItem> => {
    return api.AtualizarTreino(id, dados);
};

export const removerTreino = async (id: string): Promise<void> => {
    return api.RemoverTreino(id);
};
