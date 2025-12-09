import { useAppDispatch, useAppSelector } from '../app/hooks';
import { logout } from '../features/auth/authSlice';
import { TodoForm } from '../components/TodoForm/TodoForm';
import { TodoList } from '../components/TodoList/TodoList';
import { useNavigate } from 'react-router-dom';

export const TodosPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <span>Привет, {user?.username}!</span>
          <button onClick={handleLogout}>
            Выйти
          </button>
        </div>
        <h1>Список задач</h1>
      </div >
      <TodoForm />
      <TodoList />
    </>
  );
};