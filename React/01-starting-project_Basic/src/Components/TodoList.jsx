import React from 'react'
import "./todoList.css";

export default function TodoList({todos, onDelete}) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo} className="todo-item">
          {todo} &nbsp;
          <button onClick={() => onDelete(todo)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}
