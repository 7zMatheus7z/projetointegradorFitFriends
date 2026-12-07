import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../../stylo_css/stylo.css';
import { api } from '../../services/api';
import { cadastrarTreino, carregarTreinos, type TreinoItem } from '../../services/treinos.service';
import { obterUsuarioLogado } from '../../services/usuarios.service';

interface EsporteItem {
    id: number;
    nome: string;
    slug: string;
    imagem?: string | null;
}

function Treino() {
    const [esportes, setEsportes] = useState<EsporteItem[]>([]);
    const [treinos, setTreinos] = useState<TreinoItem[]>([]);
    const [carregando, setCarregando] = useState(false);

    const [cardRegistroAberto, setCardRegistroAberto] = useState<number | null>(null);
    const [textoTreino, setTextoTreino] = useState('');

    const [tituloDireto, setTituloDireto] = useState('');
    const [descricaoDireta, setDescricaoDireta] = useState('');

    const [novoEsporteNome, setNovoEsporteNome] = useState('');
    const [novoEsporteImagem, setNovoEsporteImagem] = useState('');
    const [mostrarFormEsporte, setMostrarFormEsporte] = useState(false);

    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [salvando, setSalvando] = useState(false);

    const usuarioLogado = obterUsuarioLogado();

    const carregarDados = async () => {
        setErro('');
        setCarregando(true);
        try {
            const [listaEsportes, listaTreinos] = await Promise.all([
                api.CarregarEsportes(),
                carregarTreinos(usuarioLogado?.id),
            ]);
            setEsportes(Array.isArray(listaEsportes) ? listaEsportes : []);
            setTreinos(Array.isArray(listaTreinos) ? listaTreinos : []);
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao carregar dados do banco de dados.');
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        carregarDados();
    }, []);

    const handleAbrirRegistro = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        setErro('');
        setSucesso('');
        if (cardRegistroAberto === id) {
            setCardRegistroAberto(null);
        } else {
            setCardRegistroAberto(id);
            setTextoTreino('');
        }
    };

    const handleSalvarTreino = async (e: React.MouseEvent, esporteNome: string) => {
        e.stopPropagation();
        setErro('');
        setSucesso('');

        if (!textoTreino.trim()) {
            setErro('Por favor, escreva algo antes de salvar.');
            return;
        }

        const usuario = obterUsuarioLogado();
        if (!usuario) {
            setErro('Faça login antes de registrar um treino.');
            return;
        }

        setSalvando(true);
        try {
            const criado = await cadastrarTreino({
                titulo: esporteNome,
                descricao: textoTreino.trim(),
                usuarioId: usuario.id,
            });

            setTreinos((prev) => [criado, ...prev]);
            setSucesso(`Treino de ${esporteNome} registrado com sucesso!`);
            setTextoTreino('');
            setCardRegistroAberto(null);
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao registrar treino.');
        } finally {
            setSalvando(false);
        }
    };

    const handleCadastrarEsporte = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');
        setSucesso('');

        if (!novoEsporteNome.trim()) {
            setErro('Informe o nome da modalidade esportiva.');
            return;
        }

        setSalvando(true);
        try {
            const criado = await api.CadastrarEsporte({
                nome: novoEsporteNome.trim(),
                imagem: novoEsporteImagem.trim() || undefined,
            });
            setEsportes((prev) => [...prev, criado].sort((a, b) => a.nome.localeCompare(b.nome)));
            setNovoEsporteNome('');
            setNovoEsporteImagem('');
            setMostrarFormEsporte(false);
            setSucesso(`Modalidade "${criado.nome}" salva no banco de dados!`);
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao cadastrar esporte.');
        } finally {
            setSalvando(false);
        }
    };

    const handleCadastrarTreinoDireto = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');
        setSucesso('');

        const usuario = obterUsuarioLogado();
        if (!usuario) {
            setErro('Faça login antes de registrar um treino.');
            return;
        }

        if (!tituloDireto.trim() || descricaoDireta.trim().length < 3) {
            setErro('Informe o título e uma descrição com pelo menos 3 caracteres.');
            return;
        }

        setSalvando(true);
        try {
            const criado = await cadastrarTreino({
                titulo: tituloDireto.trim(),
                descricao: descricaoDireta.trim(),
                usuarioId: usuario.id,
            });
            setTreinos((prev) => [criado, ...prev]);
            setTituloDireto('');
            setDescricaoDireta('');
            setSucesso('Treino salvo no banco de dados!');
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao registrar treino.');
        } finally {
            setSalvando(false);
        }
    };

    return (
        <div className="treino-master">
            <div className="treino-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <h1>Meus Treinos</h1>
                <button
                    type="button"
                    className="btn-registrar"
                    onClick={() => setMostrarFormEsporte((prev) => !prev)}
                >
                    {mostrarFormEsporte ? 'Fechar' : '+ Nova Modalidade'}
                </button>
            </div>

            {erro && (
                <p style={{ color: '#ff6b6b', marginBottom: '12px', fontWeight: 600 }} role="alert">
                    {erro}{' '}
                    {!usuarioLogado && (
                        <Link to="/login" style={{ color: '#fff', textDecoration: 'underline' }}>
                            Ir para Login
                        </Link>
                    )}
                </p>
            )}
            {sucesso && (
                <p style={{ color: '#51cf66', marginBottom: '12px', fontWeight: 600 }} role="status">
                    {sucesso}
                </p>
            )}

            {mostrarFormEsporte && (
                <form
                    onSubmit={handleCadastrarEsporte}
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '10px',
                        marginBottom: '20px',
                        padding: '16px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    }}
                >
                    <input
                        type="text"
                        className="comentario-input"
                        placeholder="Nome do esporte (ex: Corrida)"
                        value={novoEsporteNome}
                        onChange={(e) => setNovoEsporteNome(e.target.value)}
                        required
                    />
                    <input
                        type="url"
                        className="comentario-input"
                        placeholder="URL da imagem (opcional)"
                        value={novoEsporteImagem}
                        onChange={(e) => setNovoEsporteImagem(e.target.value)}
                    />
                    <button type="submit" className="btn-comentar-enviar" disabled={salvando}>
                        {salvando ? 'Salvando...' : 'Salvar Modalidade'}
                    </button>
                </form>
            )}

            <form
                onSubmit={handleCadastrarTreinoDireto}
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginBottom: '24px',
                    padding: '16px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                }}
            >
                <input
                    type="text"
                    className="comentario-input"
                    placeholder="Esporte / Título do treino"
                    value={tituloDireto}
                    onChange={(e) => setTituloDireto(e.target.value)}
                    required
                />
                <input
                    type="text"
                    className="comentario-input"
                    placeholder="Descrição do treino realizado"
                    value={descricaoDireta}
                    onChange={(e) => setDescricaoDireta(e.target.value)}
                    required
                />
                <button type="submit" className="btn-comentar-enviar" disabled={salvando}>
                    {salvando ? 'Salvando...' : 'Registrar Treino'}
                </button>
            </form>

            {carregando ? (
                <p>Carregando esportes e treinos do banco de dados...</p>
            ) : (
                <>
                    {esportes.length > 0 && (
                        <div className="treino-grid">
                            {esportes.map((esporte) => (
                                <div className="treino-card" key={esporte.id}>
                                    {esporte.imagem && (
                                        <div className="treino-imagem-container">
                                            <img
                                                src={esporte.imagem}
                                                alt={`Imagem do ${esporte.nome}`}
                                                className="treino-imagem"
                                            />
                                        </div>
                                    )}

                                    <div className="treino-card-body">
                                        <h2>{esporte.nome}</h2>
                                        <button
                                            type="button"
                                            className="btn-registrar"
                                            onClick={(e) => handleAbrirRegistro(e, esporte.id)}
                                        >
                                            {cardRegistroAberto === esporte.id ? 'Fechar' : 'Registrar'}
                                        </button>
                                    </div>

                                    {cardRegistroAberto === esporte.id && (
                                        <div
                                            className="area-registro-treino"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <textarea
                                                placeholder={`Descreva seu treino de ${esporte.nome}...`}
                                                value={textoTreino}
                                                onChange={(e) => setTextoTreino(e.target.value)}
                                                rows={3}
                                            />
                                            <button
                                                type="button"
                                                className="btn-salvar-treino"
                                                disabled={salvando}
                                                onClick={(e) => handleSalvarTreino(e, esporte.nome)}
                                            >
                                                {salvando ? 'Salvando...' : 'Salvar Treino'}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    <div style={{ marginTop: '28px' }}>
                        <h2>Treinos Registrados ({treinos.length})</h2>
                        {treinos.length === 0 ? (
                            <p>Nenhum treino registrado no banco de dados ainda.</p>
                        ) : (
                            <div className="treino-grid" style={{ marginTop: '12px' }}>
                                {treinos.map((treino) => (
                                    <div className="treino-card" key={treino.id}>
                                        <div className="treino-card-body">
                                            <h2>{treino.titulo}</h2>
                                            <p>{treino.descricao}</p>
                                            <small>
                                                {new Date(treino.dataCriacao).toLocaleString('pt-BR')}
                                            </small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default Treino;
