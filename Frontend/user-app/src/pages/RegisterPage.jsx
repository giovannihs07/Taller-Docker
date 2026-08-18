import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { userService } from '../api/userService';
import AppLayout from '../components/layout/AppLayout';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import FormCard from '../components/ui/FormCard';
import Input from '../components/ui/Input';

const initialForm = {
  userName: '',
  password: '',
  nombre: '',
  apellido: '',
  email: '',
  cedula: '',
  telefono: '',
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const created = await userService.register(form);
      setSuccess(`Usuario "${created.userName}" registrado correctamente. Ya puedes iniciar sesión.`);
      setForm(initialForm);

      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      if (err.status === 409) {
        setError(err.message || 'El usuario ya existe (email o cédula duplicados).');
      } else if (err.status === 400 && err.details) {
        setError(Object.values(err.details).join('. '));
      } else {
        setError(err.message || 'No se pudo completar el registro.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout title="Registro de usuario">
      <div className="page-center page-center--wide">
        <FormCard
          title="Crear cuenta"
          subtitle="Completa el formulario para registrarte en la plataforma"
          footer={
            <p>
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
            </p>
          }
        >
          <form className="form form--grid" onSubmit={handleSubmit}>
            <Alert type="error" message={error} onClose={() => setError('')} />
            <Alert type="success" message={success} />

            <Input
              id="userName"
              name="userName"
              label="Usuario *"
              value={form.userName}
              onChange={handleChange}
              required
            />
            <Input
              id="password"
              name="password"
              type="password"
              label="Contraseña *"
              value={form.password}
              onChange={handleChange}
              required
            />
            <Input
              id="nombre"
              name="nombre"
              label="Nombre *"
              value={form.nombre}
              onChange={handleChange}
              required
            />
            <Input
              id="apellido"
              name="apellido"
              label="Apellido *"
              value={form.apellido}
              onChange={handleChange}
              required
            />
            <Input
              id="email"
              name="email"
              type="email"
              label="Email *"
              value={form.email}
              onChange={handleChange}
              required
            />
            <Input
              id="cedula"
              name="cedula"
              label="Cédula *"
              value={form.cedula}
              onChange={handleChange}
              required
            />
            <Input
              id="telefono"
              name="telefono"
              label="Teléfono"
              value={form.telefono}
              onChange={handleChange}
            />

            <div className="form__actions">
              <Button type="submit" loading={loading}>
                Registrarse
              </Button>
            </div>
          </form>
        </FormCard>
      </div>
    </AppLayout>
  );
}
