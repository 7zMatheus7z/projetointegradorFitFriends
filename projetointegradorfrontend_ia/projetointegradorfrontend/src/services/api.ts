// src/services/api.ts
// Configuração base de integração com o back-end NestJS

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
        },
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
        const msg = Array.isArray(data?.message)
            ? data.message.join(', ')
            : data?.message || `Erro na requisição (${response.status})`;
        throw new Error(msg);
    }

    return data as T;
}

export const api = {
    // ================= USUÁRIOS =================
    CarregarUsuarios: async () => {
        return request<{ message: string; usuarios: any[] }>('/usuarios');
    },

    BuscarUsuarioPorId: async (id: string) => {
        return request<{ message: string; usuario: any | null }>(`/usuarios/${id}`);
    },

    CadastrarUsuario: async (dadosUsuario: {
        nome: string;
        idade: number;
        cidade: string;
        email: string;
        telefone: string;
        senha: string;
        endereco?: string;
    }) => {
        return request<{ message: string; id: string | null }>('/usuarios', {
            method: 'POST',
            body: JSON.stringify(dadosUsuario),
        });
    },

    RealizarLogin: async (dadosLogin: { email: string; senha: string }) => {
        return request<{
            message: string;
            usuario: { id: string; nome: string; email: string; cidade?: string } | null;
        }>('/usuarios/login', {
            method: 'POST',
            body: JSON.stringify(dadosLogin),
        });
    },

    AtualizarUsuario: async (id: string, dadosUsuario: Record<string, any>) => {
        return request<{ message: string; id: string | null }>(`/usuarios/${id}`, {
            method: 'PUT',
            body: JSON.stringify(dadosUsuario),
        });
    },

    // ================= TREINOS =================
    CarregarTreinos: async (usuarioId?: string) => {
        const query = usuarioId ? `?usuarioId=${encodeURIComponent(usuarioId)}` : '';
        return request<any[]>(`/treinos${query}`);
    },

    CadastrarTreino: async (dadosTreino: {
        titulo: string;
        descricao: string;
        usuarioId: string;
    }) => {
        return request<any>('/treinos', {
            method: 'POST',
            body: JSON.stringify(dadosTreino),
        });
    },

    AtualizarTreino: async (id: string, dadosTreino: { titulo?: string; descricao?: string }) => {
        return request<any>(`/treinos/${id}`, {
            method: 'PUT',
            body: JSON.stringify(dadosTreino),
        });
    },

    RemoverTreino: async (id: string) => {
        return request<void>(`/treinos/${id}`, {
            method: 'DELETE',
        });
    },

    // ================= TIMELINE (POSTS) =================
    CarregarPosts: async () => {
        return request<any[]>('/timeline');
    },

    CriarPost: async (dadosPost: { usuarioId: string; conteudo: string }) => {
        return request<any>('/timeline', {
            method: 'POST',
            body: JSON.stringify(dadosPost),
        });
    },

    // ================= COMENTÁRIOS =================
    CarregarComentarios: async (postId: number) => {
        return request<any[]>(`/timeline/${postId}/comentarios`);
    },

    CriarComentario: async (postId: number, dadosComentario: { usuarioId: string; conteudo: string }) => {
        return request<any>(`/timeline/${postId}/comentarios`, {
            method: 'POST',
            body: JSON.stringify(dadosComentario),
        });
    },

    RemoverComentario: async (postId: number, comentarioId: number) => {
        return request<void>(`/timeline/${postId}/comentarios/${comentarioId}`, {
            method: 'DELETE',
        });
    },

    // ================= CURTIDAS =================
    CarregarCurtidas: async (postId: number) => {
        return request<any[]>(`/timeline/${postId}/curtidas`);
    },

    AlternarCurtida: async (postId: number, usuarioId: string) => {
        return request<{
            postagemId: number;
            usuarioId: string;
            curtido: boolean;
            totalCurtidas: number;
        }>(`/timeline/${postId}/curtidas`, {
            method: 'POST',
            body: JSON.stringify({ usuarioId }),
        });
    },

    // ================= PARCEIROS =================
    CarregarParceiros: async (esporte?: string, busca?: string) => {
        const params = new URLSearchParams();
        if (esporte) params.set('esporte', esporte);
        if (busca) params.set('busca', busca);
        const query = params.toString() ? `?${params.toString()}` : '';
        return request<any[]>(`/parceiros${query}`);
    },

    CadastrarParceiro: async (dados: {
        nome: string;
        esporte: string;
        cidade?: string;
        descricao?: string;
    }) => {
        return request<any>('/parceiros', {
            method: 'POST',
            body: JSON.stringify(dados),
        });
    },

    RemoverParceiro: async (id: string) => {
        return request<void>(`/parceiros/${id}`, {
            method: 'DELETE',
        });
    },

    // ================= ESPORTES =================
    CarregarEsportes: async () => {
        return request<any[]>('/esportes');
    },

    CadastrarEsporte: async (dados: { nome: string; slug?: string; imagem?: string }) => {
        return request<any>('/esportes', {
            method: 'POST',
            body: JSON.stringify(dados),
        });
    },

    // ================= RECEITAS =================
    CarregarReceitas: async () => {
        return request<any[]>('/receitas');
    },

    CadastrarReceita: async (dados: {
        nome: string;
        categoria: string;
        tempo: string;
        imagem?: string;
        ingredientes: string[];
        modoPreparo: string[];
    }) => {
        return request<any>('/receitas', {
            method: 'POST',
            body: JSON.stringify(dados),
        });
    },
};
