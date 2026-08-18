import { useState } from 'react';
import Swal from 'sweetalert2';
import { userService } from '../api/userService';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

export default function DashboardPage() {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [foundUser, setFoundUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [listLoading, setListLoading] = useState(false);

  const showAlert = (icon, title, text) => {
    Swal.fire({
      icon,
      title,
      text,
      confirmButtonColor: '#3b82f6',
      background: '#1e293b',
      color: '#f8fafc',
      customClass: {
        popup: 'sweetalert2-popup',
        confirmButton: 'sweetalert2-confirm-btn',
      },
      didOpen: () => {
        document.querySelector('.swal2-popup').style.borderRadius = '18px';
      },
    });
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    setLoading(true);
    setFoundUser(null);

    try {
      const result = await userService.getByEmail(email.trim());
      setFoundUser(result);
    } catch (err) {
      const message = err.status === 409
        ? `No se encontró ningún usuario con el email: ${email.trim()}.`
        : err.status === 403
          ? 'No tienes permisos para consultar usuarios. Inicia sesión como administrador.'
          : `No se encontró ningún usuario con el email: ${email.trim()}.`;

      showAlert('error', 'Usuario no encontrado', message);
    } finally {
      setLoading(false);
    }
  };

  const handleListUsers = async () => {
    setListLoading(true);
    setUsers([]);

    try {
      const result = await userService.listAll();
      setUsers(result);
    } catch (err) {
      const message = err.status === 403
        ? 'No tienes permisos para listar usuarios. Inicia sesión como administrador.'
        : 'El usuario no existe o las credenciales son inválidas.';

      showAlert('error', 'No se pudo cargar', message);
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
              <Input
                id="searchEmail"
                name="searchEmail"
                type="email"
                label="Email del usuario"
                placeholder="usuario@ejemplo.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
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
