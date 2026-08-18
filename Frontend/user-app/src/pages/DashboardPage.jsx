import { useState } from 'react';
import { userService } from '../api/userService';
import AppLayout from '../components/layout/AppLayout';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

export default function DashboardPage() {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [foundUser, setFoundUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState('');

  const handleSearch = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setFoundUser(null);

    try {
      const result = await userService.getByEmail(email.trim());
      setFoundUser(result);
    } catch (err) {
      if (err.status === 409) {
        setError(`Usuario no encontrado con el email: ${email.trim()}`);
      } else if (err.status === 403) {
        setError('No tienes permisos para consultar usuarios. Inicia sesión como administrador.');
      } else {
        setError(err.message || 'No se pudo consultar el usuario.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleListUsers = async () => {
    setListLoading(true);
    setListError('');
    setUsers([]);

    try {
      const result = await userService.listAll();
      setUsers(result);
    } catch (err) {
      if (err.status === 403) {
        setListError('No tienes permisos para listar usuarios. Inicia sesión como administrador.');
      } else {
        setListError(err.message || 'No se pudo obtener la lista de usuarios.');
      }
    } finally {
      setListLoading(false);
    }
  };

  return (
    <AppLayout title="Menú principal">
      <div className="dashboard">
        <section className="dashboard__welcome">
          <h1>Menú principal</h1>
          <p>
            Sesión activa como <strong>{user?.userName}</strong> (ID: {user?.id})
          </p>
        </section>

        <div className="dashboard__grid">
          <section className="dashboard__card">
            <h2>Consultar usuario por email</h2>
            <p className="dashboard__hint">
              Busca si un usuario existe en el sistema. Si existe, verás sus datos; si no, recibirás un mensaje de error.
            </p>

            <form className="form" onSubmit={handleSearch}>
              <Alert type="error" message={error} onClose={() => setError('')} />

              <Input
                id="searchEmail"
                name="searchEmail"
                type="email"
                label="Email del usuario"
                placeholder="usuario@ejemplo.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError('');
                  setFoundUser(null);
                }}
                required
              />

              <Button type="submit" loading={loading}>
                Buscar usuario
              </Button>
            </form>

            {foundUser && (
              <div className="user-result user-result--found">
                <h3>Usuario encontrado</h3>
                <ul>
                  <li><strong>ID:</strong> {foundUser.id}</li>
                  <li><strong>Usuario:</strong> {foundUser.userName}</li>
                  <li><strong>Nombre:</strong> {foundUser.nombre} {foundUser.apellido}</li>
                  <li><strong>Email:</strong> {foundUser.email}</li>
                  <li><strong>Cédula:</strong> {foundUser.cedula}</li>
                  <li><strong>Teléfono:</strong> {foundUser.telefono || 'N/A'}</li>
                  <li><strong>Estado:</strong> {foundUser.active ? 'Activo' : 'Inactivo'}</li>
                  <li><strong>Creado:</strong> {foundUser.created}</li>
                </ul>
              </div>
            )}
          </section>

          <section className="dashboard__card">
            <h2>Listar todos los usuarios</h2>
            <p className="dashboard__hint">
              Función disponible para administradores. Muestra todos los usuarios registrados.
            </p>

            <Alert type="error" message={listError} onClose={() => setListError('')} />

            <Button onClick={handleListUsers} loading={listLoading}>
              Cargar usuarios
            </Button>

            {users.length > 0 && (
              <div className="users-table-wrapper">
                <table className="users-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Usuario</th>
                      <th>Nombre</th>
                      <th>Email</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.userName}</td>
                        <td>{item.nombre} {item.apellido}</td>
                        <td>{item.email}</td>
                        <td>{item.active ? 'Activo' : 'Inactivo'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </AppLayout>
  );
}
