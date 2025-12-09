import { useState, type FormEvent } from 'react';
import { useAppDispatch } from '../../app/hooks';
import { authApi } from '../../features/auth/authApi';
import { setCredentials } from '../../features/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import Loader from '../Loader/Loader';
import './AuthForm.css'

interface AuthFormProps {
  mode: 'login' | 'register';
}

export const AuthForm = ({ mode }: AuthFormProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [login, { isLoading: isLoginLoading }] = authApi.useLoginMutation();
  const [register, { isLoading: isRegisterLoading }] = authApi.useRegisterMutation();

  const isLoading = mode === 'login' ? isLoginLoading : isRegisterLoading;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const result = mode === 'login'
        ? await login({ username, password }).unwrap()
        : await register({ username, password }).unwrap();

      console.log('Login/Register result:', result);

      dispatch(setCredentials({
        user: result.user || { username },
        accessToken: result.accessToken || result.access,
        refreshToken: result.refreshToken || result.refresh,
      }));

      navigate('/todos');
    } catch (err: any) {
      console.error('Auth error:', err);
      setError(err.data?.detail || err.data?.message || 'Произошла ошибка');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>{mode === 'login' ? 'Вход' : 'Регистрация'}</h2>
      {error && <div className="auth-error">{error}</div>}
      <div>
        <label className="auth-label">Имя пользователя:</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="auth-input"
        />
      </div>
      <div>
        <label className="auth-label">Пароль:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="auth-input"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="auth-button"
      >
        {isLoading ? <Loader /> : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
      </button>
    </form>
  );
};