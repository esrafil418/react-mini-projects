import React from "react";
import { useState } from "react";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  //   !when we Click on the button this action will be happen 👇
  const handleSubmit = () => {
    setTodos((todos) => {
      return todos.concat({
        text: input,
        id: Math.floor(Math.random() * 10),
      });
    });
    setInput("");
  };
  //  !i don't know what is that but it's remove that todo whem we click on x 😁
  const removeTodo = (id) =>
    setTodos((todos) => todos.filter((t) => t.id !== id));
  //   !------------------------------------------
  return (
    <div className="container">
      <h1> Todo List</h1>
      <input
        type="text"
        placeholder="New Todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      ></input>

      <button onClick={handleSubmit}>Submit</button>

      <ul className="todos-list">
        {todos.map(({ text, id }) => (
          <li className="todo" key={id}>
            <span>{text}</span>
            <button className="close" onClick={() => removeTodo(id)}>
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
