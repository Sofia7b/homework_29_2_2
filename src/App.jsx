import React, { useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { configureStore, createSlice, nanoid } from "@reduxjs/toolkit";

const todosSlice = createSlice({
  name: "todos",
  initialState: [
    { id: nanoid(), text: "Redux" },
    { id: nanoid(), text: "React" },
    { id: nanoid(), text: "JS" },
  ],
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(text) {
        return { payload: { id: nanoid(), text } };
      },
    },
  },
});
const { addTodo } = todosSlice.actions;
const store = configureStore({ reducer: { todos: todosSlice.reducer } });

function TodoForm() {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();
  const onSubmit = (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    dispatch(addTodo(text));
    setValue("");
  };
  return (
    <form className="add-form" onSubmit={onSubmit}>
      <input
        className="add-input"
        placeholder="Введите задачу…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className="add-btn" type="submit">Добавить</button>
    </form>
  );
}

function TodoList() {
  const todos = useSelector((s) => s.todos);
  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <li key={t.id} className="todo-item">{t.text}</li>
      ))}
    </ul>
  );
}

function Footer() {
  const count = useSelector((s) => s.todos.length);
  return <div className="footer">Всего: {count}</div>;
}

export default function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <h1 className="title">TODO</h1>
        <TodoForm />
        <h2 className="subtitle">TODOS</h2>
        <TodoList />
        <Footer />
      </div>
    </Provider>
  );
}
