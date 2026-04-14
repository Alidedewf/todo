import { useState, useEffect } from 'react';
import api from './api';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('todo_token') || '');
  const [todos, setTodos] = useState([]);
  const [authData, setAuthData] = useState({ username: '', password: '' });
  const [newTodo, setNewTodo] = useState({ title: '', memo: '' });
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      fetchTodos();
    }
  }, [token]);

  const fetchTodos = async () => {
    try {
      const response = await api.get('/todos/');
      setTodos(response.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) handleLogout();
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isLogin ? '/login/' : '/signup/';
    try {
      const response = await api.post(endpoint, authData);
      const newToken = response.data.token;
      localStorage.setItem('todo_token', newToken);
      setToken(newToken);
    } catch (err) {
      setError(err.response?.data?.error || 'Ошибка авторизации');
    }
  };

  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.title) return;
    try {
      await api.post('/todos/', newTodo);
      setNewTodo({ title: '', memo: '' });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComplete = async (id) => {
    try {
      await api.put(`/todos/${id}/complete/`);
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}/`);
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('todo_token');
    setToken('');
    setTodos([]);
  };

  if (!token) {
    return (
      <div className="auth-container">
        <form className="glass-card" onSubmit={handleAuth}>
          <h1>{isLogin ? 'С возвращением' : 'Присоединяйтесь'}</h1>
          <p className="subtitle">{isLogin ? 'Войдите, чтобы управлять задачами' : 'Создайте аккаунт, чтобы начать'}</p>
          {error && <div className="error-msg">{error}</div>}
          <input 
            type="text" 
            placeholder="Имя пользователя" 
            value={authData.username} 
            onChange={(e) => setAuthData({...authData, username: e.target.value})}
            required
          />
          <input 
            type="password" 
            placeholder="Пароль" 
            value={authData.password} 
            onChange={(e) => setAuthData({...authData, password: e.target.value})}
            required
          />
          <button type="submit" className="primary-btn">{isLogin ? 'Войти' : 'Создать аккаунт'}</button>
          <p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <nav className="glass-nav">
        <span className="logo">TODO<span>MASTER</span></span>
        <button className="logout-btn" onClick={handleLogout}>Выйти</button>
      </nav>

      <main>
        <form className="todo-form glass-card" onSubmit={handleCreateTodo}>
          <input 
            type="text" 
            placeholder="Что нужно сделать?" 
            value={newTodo.title}
            onChange={(e) => setNewTodo({...newTodo, title: e.target.value})}
            required
          />
          <textarea 
            placeholder="Детали (необязательно)" 
            value={newTodo.memo}
            onChange={(e) => setNewTodo({...newTodo, memo: e.target.value})}
          />
          <button type="submit" className="add-btn">Добавить задачу</button>
        </form>

        <div className="todo-list">
          {todos.map(todo => (
            <div key={todo.id} className={`todo-item glass-card ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <h3>{todo.title}</h3>
                {todo.memo && <p>{todo.memo}</p>}
                <span className="date">{new Date(todo.created).toLocaleDateString()}</span>
              </div>
              <div className="todo-actions">
                <button className="complete-toggle" onClick={() => toggleComplete(todo.id)}>
                  {todo.completed ? 'Вернуть' : 'Готово'}
                </button>
                <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Удалить</button>
              </div>
            </div>
          ))}
          {todos.length === 0 && <p className="empty-msg">Задач пока нет. Хорошего дня! ☀️</p>}
        </div>
      </main>
    </div>
  );
}

export default App;
