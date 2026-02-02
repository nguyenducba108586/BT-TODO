import React, { useState } from 'react';
import './App.css';
import { FaTrash, FaPen } from 'react-icons/fa'; // Import icon thùng rác và bút

const TodoApp = () => {
  // Dữ liệu mẫu ban đầu giống trong ảnh
  const [todos, setTodos] = useState([
    { id: 1, text: 'Go to supermarket', isDone: false },
    { id: 2, text: 'Do my homework', isDone: true }, // Cái này đã xong
    { id: 3, text: 'Play game', isDone: false },
    { id: 4, text: 'Read novel', isDone: false },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // Các trạng thái: all, done, in-progress

  // Thêm công việc mới
  const handleAdd = () => {
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      isDone: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // Xóa công việc
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Sửa công việc (Dùng prompt đơn giản)
  const handleEdit = (id) => {
    const todoToEdit = todos.find((t) => t.id === id);
    const newText = prompt("Update task:", todoToEdit.text);
    if (newText && newText.trim() !== "") {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, text: newText } : todo
        )
      );
    }
  };

  // Đổi trạng thái (Xong/Chưa xong)
  const toggleStatus = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  // Lọc danh sách theo Tab
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'done') return todo.isDone;
    if (filter === 'in-progress') return !todo.isDone;
    return true;
  });

  return (
    <div className="container">
      <div className="todo-card">
        <h1 className="title">TODO</h1>

        {/* Ô nhập liệu và nút Create */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Input search key"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="btn-create" onClick={handleAdd}>Create</button>
        </div>

        {/* 3 Nút lọc: All, Done, In-progress */}
        <div className="filter-group">
          <button 
            className={`btn-filter ${filter === 'all' ? 'active' : ''}`} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`btn-filter ${filter === 'done' ? 'active' : ''}`} 
            onClick={() => setFilter('done')}
          >
            Done
          </button>
          <button 
            className={`btn-filter ${filter === 'in-progress' ? 'active' : ''}`} 
            onClick={() => setFilter('in-progress')}
          >
            In-progress
          </button>
        </div>

        {/* Danh sách hiển thị */}
        <div className="todo-list">
          {filteredTodos.map((todo) => (
            <div key={todo.id} className="todo-item">
              <span 
                className={`todo-text ${todo.isDone ? 'done' : ''}`}
                onClick={() => toggleStatus(todo.id)}
                title="Click để đánh dấu hoàn thành"
              >
                {todo.text}
              </span>
              <div className="action-buttons">
                <button 
                  className="btn-icon btn-delete" 
                  onClick={() => handleDelete(todo.id)}
                >
                  <FaTrash />
                </button>
                <button 
                  className="btn-icon btn-edit"
                  onClick={() => handleEdit(todo.id)}
                >
                  <FaPen />
                </button>
              </div>
            </div>
          ))}
          {filteredTodos.length === 0 && <p className="empty-msg">No tasks found.</p>}
        </div>
      </div>
    </div>
  );
};

export default TodoApp;