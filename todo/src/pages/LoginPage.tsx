import { AuthForm } from '../components/AuthForm/AuthForm';
import { Link } from 'react-router-dom';

export const LoginPage = () => {
  return (
    <>
      <AuthForm mode="login" />
      <Link to="/register">
        Нет аккаунта? Зарегистрироваться
      </Link>
    </>
  );
};