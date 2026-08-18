import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import FormCard from '../components/ui/FormCard';
import Input from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

const initialForm = { userName: '', password: '' };

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await login(form);
      showAlert('success', 'Inicio de sesión exitoso', 'Bienvenido al sistema.');
      navigate('/dashboard');
    } catch (err) {
      const message = err.status === 401 || err.status === 404
        ? 'El usuario no existe o las credenciales son inválidas.'
        : err.message || 'El usuario no existe o las credenciales son inválidas.';

      showAlert('error', 'Error de acceso', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout title="Iniciar sesión">
      <div className="page-center">
        <FormCard
          title="Bienvenido"
          subtitle="Ingresa tus credenciales para acceder al sistema"
          footer={
            <p>
              ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
            </p>
          }
        >
          <form className="form" onSubmit={handleSubmit}>
            <Input
              id="userName"
              name="userName"
              label="Usuario"
              placeholder="Ej: Admin"
              value={form.userName}
              onChange={handleChange}
              required
              autoComplete="username"
            />

            <Input
              id="password"
              name="password"
              type="password"
              label="Contraseña"
              placeholder="Tu contraseña"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              showPasswordToggle
            />

            <Button type="submit" loading={loading}>
              Ingresar
            </Button>
          </form>
        </FormCard>
      </div>
    </AppLayout>
  );
}
