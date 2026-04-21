import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, AlertCircle, Loader } from 'lucide-react';
import authService, { CaptchaResponse } from '../services/auth.service';
import styles from './Login.module.css';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [captcha, setCaptcha] = useState<CaptchaResponse | null>(null);
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCaptcha();
  }, []);

  const loadCaptcha = async () => {
    try {
      const captchaData = await authService.generateCaptcha();
      setCaptcha(captchaData);
    } catch (err) {
      setError('Error generando CAPTCHA');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!captcha) {
        setError('CAPTCHA no disponible');
        return;
      }

      await authService.login({
        email: formData.email,
        password: formData.password,
        captchaToken: captcha.token,
      });

      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
      loadCaptcha();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>🏔️ Bolivia Tours</h1>
        <p className={styles.subtitle}>Sistema de Registro Turístico</p>

        {error && (
          <div className={styles.alert}>
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className={styles.group}>
            <label className={styles.label}>
              <Mail size={20} />
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="tu@email.com"
              required
              className={styles.input}
            />
          </div>

          <div className={styles.group}>
            <label className={styles.label}>
              <Lock size={20} />
              Contraseña
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              required
              className={styles.input}
            />
          </div>

          {captcha && (
            <div className={styles.captchaBox}>
              <p className={styles.captchaChallenge}>{captcha.challenge}</p>
              <input
                type="text"
                value={captchaAnswer}
                onChange={(e) => setCaptchaAnswer(e.target.value)}
                placeholder="Respuesta"
                className={styles.input}
              />
            </div>
          )}

          <button type="submit" disabled={loading} className={styles.button}>
            {loading ? (
              <>
                <Loader size={20} className={styles.spinner} />
                Ingresando...
              </>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
        </form>

        <p className={styles.footer}>
          ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
        </p>

        <div className={styles.testCreds}>
          <p>Credenciales de prueba:</p>
          <p>Email: admin@bolivia-tours.com</p>
          <p>Contraseña: Admin123!@</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
