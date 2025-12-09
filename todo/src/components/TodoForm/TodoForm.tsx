import { useState, type FormEvent } from 'react';
import { useCreateTodoMutation } from '../../features/todos/todosApi';
import './TodoForm.css';

export const TodoForm = () => {
  const [title, setTitle] = useState('');
  const [createTodo, { isLoading }] = useCreateTodoMutation();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await createTodo({ title: title.trim() }).unwrap();
      setTitle('');
    } catch (error) {
      console.error('Ошибка при создании задачи:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="todo-form-container">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Новая задача..."
          disabled={isLoading}
          className="todo-input"
        />
        <button
          type="submit"
          disabled={isLoading || !title.trim()}
          className="todo-button"
        >
          Добавить
        </button>
      </div>
    </form>
  );
};