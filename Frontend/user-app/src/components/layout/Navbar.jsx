import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';

export default function Navbar({ title = 'UserApp' }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">UA</span>
        <h2>{title}</h2>
      </div>
      {user && (
        <div className="navbar__actions">
          <span className="navbar__user">Hola, {user.userName}</span>
          <Button variant="secondary" onClick={handleLogout}>
            Cerrar sesión
          </Button>
        </div>
      )}
      {!user && (
        <div className="navbar__actions">
          <Link to="/login" className="navbar__link">
            Iniciar sesión
          </Link>
          <Link to="/register" className="navbar__link navbar__link--accent">
            Registrarse
          </Link>
        </div>
      )}
    </nav>
  );
}
