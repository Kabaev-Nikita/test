import { type Todo } from '../../types';
import { useUpdateTodoMutation, useDeleteTodoMutation } from '../../features/todos/todosApi';
import './TodoItem.css';

interface TodoItemProps {
  todo: Todo;
}

export const TodoItem = ({ todo }: TodoItemProps) => {
  const [updateTodo, { isLoading: isUpdating }] = useUpdateTodoMutation();
  const [deleteTodo, { isLoading: isDeleting }] = useDeleteTodoMutation();

  const handleToggle = async () => {
    try {
      await updateTodo({ id: todo.id, completed: !todo.completed }).unwrap();
    } catch (error) {
      console.error('Ошибка при обновлении задачи:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo(todo.id).unwrap();
    } catch (error) {
      console.error('Ошибка при удалении задачи:', error);
    }
  };

  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        disabled={isUpdating}
        className="todo-checkbox"
      />
      <span className={`todo-title ${todo.completed ? 'completed' : ''}`}>
        {todo.title}
      </span>
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="todo-delete-button"
      >
        {isDeleting ? '...' : 'Удалить'}
      </button>
    </div>
  );
};