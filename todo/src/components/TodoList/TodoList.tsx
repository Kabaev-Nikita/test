import { useState } from 'react';
import { useGetTodosQuery } from '../../features/todos/todosApi';
import { TodoItem } from '../TodoItem/TodoItem';
import { type Todo } from '../../types';
import Loader from '../Loader/Loader';
import './TodoList.css';

type Filter = 'all' | 'active' | 'completed';

export const TodoList = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const { data: todos = [], isLoading, error } = useGetTodosQuery();

  const filteredTodos: Todo[] = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  if (isLoading) {
    return (
      <div className="todo-loading">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="todo-error">
        Ошибка при загрузке задач
      </div>
    );
  }

  return (
    <div>
      <div className="todo-filters">
        <button
          onClick={() => setFilter('all')}
          className={`todo-filter-button ${filter === 'all' ? 'active' : ''}`}
        >
          Все
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`todo-filter-button ${filter === 'active' ? 'active' : ''}`}
        >
          Активные
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`todo-filter-button ${filter === 'completed' ? 'active' : ''}`}
        >
          Выполненные
        </button>
      </div>

      {filteredTodos.length === 0 ? (
        <div className="todo-empty">
          {filter === 'all' ? 'Нет задач' : filter === 'active' ? 'Нет активных задач' : 'Нет выполненных задач'}
        </div>
      ) : (
        <div>
          {filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
};