export interface UsuarioLogado {
    id: string;
    nome: string;
    email: string;
    cidade?: string;
}

const STORAGE_KEY = 'fitfriends_usuario_logado';

export const salvarUsuarioLogado = (usuario: UsuarioLogado): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(usuario));
};

export const obterUsuarioLogado = (): UsuarioLogado | null => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as UsuarioLogado) : null;
    } catch {
        return null;
    }
};

export const limparUsuarioLogado = (): void => {
    localStorage.removeItem(STORAGE_KEY);
};
