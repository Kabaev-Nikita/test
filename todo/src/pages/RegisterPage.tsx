import { AuthForm } from '../components/AuthForm/AuthForm';
import { Link } from 'react-router-dom';

export const RegisterPage = () => {
  return (
    <>
      <AuthForm mode="register" />
      <Link to="/login">
        Уже есть аккаунт? Войти
      </Link>
    </>
  );
};