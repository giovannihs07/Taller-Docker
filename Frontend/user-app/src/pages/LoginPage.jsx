import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import Alert from '../components/ui/Alert';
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
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      if (err.status === 401) {
        setError('Credenciales inválidas. El usuario no existe o la contraseña es incorrecta.');
      } else {
        setError(err.message || 'No se pudo iniciar sesión. Intenta de nuevo.');
      }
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
            <Alert type="error" message={error} onClose={() => setError('')} />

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
