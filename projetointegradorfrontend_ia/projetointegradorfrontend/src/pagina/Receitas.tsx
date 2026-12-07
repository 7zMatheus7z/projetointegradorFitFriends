import { useEffect, useState } from 'react';
import '../stylo_css/stylo.css';
import { api } from '../services/api';

interface Receita {
    id: number;
    nome: string;
    categoria: string;
    tempo: string;
    imagem?: string | null;
    ingredientes: string[];
    modoPreparo: string[];
}

function ReceitasSaudaveis() {
    const [receitas, setReceitas] = useState<Receita[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');

    useEffect(() => {
        const carregar = async () => {
            setErro('');
            setCarregando(true);
            try {
                const dados = await api.CarregarReceitas();
                setReceitas(Array.isArray(dados) ? dados : []);
            } catch (err) {
                setErro(err instanceof Error ? err.message : 'Erro ao carregar receitas do banco de dados.');
            } finally {
                setCarregando(false);
            }
        };

        carregar();
    }, []);

    return (
        <div className="treino-master">
            <div className="treino-header">
                <h1>Receitas Saudáveis</h1>
            </div>

            {erro && (
                <p style={{ color: '#ff6b6b', marginBottom: '12px', fontWeight: 600 }} role="alert">
                    {erro}
                </p>
            )}

            <div className="treino-grid">
                {carregando ? (
                    <p>Carregando receitas...</p>
                ) : receitas.length === 0 ? (
                    <p>Nenhuma receita cadastrada no banco de dados ainda.</p>
                ) : (
                    receitas.map((receita) => (
                        <div className="treino-card receita-card" key={receita.id}>
                            {receita.imagem && (
                                <div className="treino-imagem-container">
                                    <img
                                        src={receita.imagem}
                                        alt={receita.nome}
                                        className="treino-imagem"
                                    />
                                </div>
                            )}

                            <div className="treino-card-body">
                                <h2>{receita.nome}</h2>
                                <p className="receita-meta">
                                    ⏱️ {receita.tempo} | 🏷️ {receita.categoria}
                                </p>
                            </div>

                            <div className="area-registro-treino receita-detalhes">
                                <strong>Ingredientes:</strong>
                                <ul className="receita-lista">
                                    {receita.ingredientes.map((ing, i) => (
                                        <li key={i}>{ing}</li>
                                    ))}
                                </ul>

                                <strong>Modo de Preparo:</strong>
                                <ol className="receita-lista">
                                    {receita.modoPreparo.map((passo, i) => (
                                        <li key={i}>{passo}</li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default ReceitasSaudaveis;
