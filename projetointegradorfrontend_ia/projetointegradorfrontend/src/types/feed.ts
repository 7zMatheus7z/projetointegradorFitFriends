export type tpComentario = {
    id: number;
    postagemId: number;
    usuarioId: string;
    pessoaId?: string | null;
    autor: string;
    conteudo: string;
    data: string;
};

export type tpCurtida = {
    id: number;
    postagemId: number;
    usuarioId: string;
    pessoaId?: string | null;
    data: string;
};

export type tpFeed = {
    id: number;
    usuarioId: string;
    autor: string;
    avatar?: string;
    conteudo: string;
    curtidas: number;
    comentarios: number;
    data: string;
    listaComentarios?: tpComentario[];
    listaCurtidas?: tpCurtida[];
};
