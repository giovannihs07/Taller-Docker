import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { userService } from '../api/userService';
import AppLayout from '../components/layout/AppLayout';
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
      const created = await userService.register(form);
      setForm(initialForm);
      showAlert('success', 'Registro exitoso', `¡Usuario "${created.userName}" registrado correctamente!`);
      setTimeout(() => navigate('/login'), 1800);
    } catch (err) {
      let message = 'No se pudo completar el registro.';

      if (err.status === 409) {
        message = err.message || 'El usuario ya existe (email o cédula duplicados).';
      } else if (err.status === 400 && err.details) {
        message = Object.values(err.details).join('. ');
      }

      showAlert('error', 'No se pudo registrar', message);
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
              showPasswordToggle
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
