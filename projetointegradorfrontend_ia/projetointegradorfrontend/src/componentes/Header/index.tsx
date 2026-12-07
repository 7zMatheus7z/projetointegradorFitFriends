import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../../stylo_css/stylo.css';
import { limparUsuarioLogado, obterUsuarioLogado } from '../../services/usuarios.service';

function Header() {
    useLocation();
    const navigate = useNavigate();
    const usuario = obterUsuarioLogado();

    const handleLogout = () => {
        limparUsuarioLogado();
        navigate('/login');
    };

    return (
        <header className="header-master">
            <div className="header-logo">
                <Link to="/">Fit Friends</Link>
            </div>

            <nav className="header-nav">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/treino" className="nav-link">Treinos</Link>
                <Link to="/parceiros" className="nav-link">Parceiros</Link>
                <Link to="/usuario" className="nav-link">Perfil</Link>

                {usuario ? (
                    <>
                        <span className="nav-link" style={{ opacity: 0.85 }}>
                            Olá, {usuario.nome.split(' ')[0]}
                        </span>
                        <button type="button" onClick={handleLogout} className="btn-nav-cadastro">
                            Sair
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/cadastro" className="btn-nav-cadastro">Criar Conta</Link>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Header;
