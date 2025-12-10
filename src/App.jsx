import React from "react";
import { Edit, Trash2 } from "lucide-react";
import "./App.css";
import { useState } from "react";
const App = () => {
  const [text, setText] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [todolist, setTodolist] = useState([]);
  const handletext = (e) => {
    setText(e.target.value);
  };
  const handleTodo = () => {
    if (text == "") {
      alert("Please enter a value");
      return;
    }
    if (editIndex !== null) {
      // Update mode: replace the item at editIndex
      const copy = [...todolist];
      copy[editIndex] = text;
      setTodolist(copy);

      // finish edit
      setEditIndex(null);
      setText("");
      return;
    }
    setTodolist((prev) => [...prev, text]);
    setText("");
  };

  const deleteTodo = (id) => {
    let copyTodo = [...todolist];
    copyTodo.splice(id, 1);
    setTodolist(copyTodo);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setText(todolist[index]);
  };
  return (
    <div className="text-center mt-15 bg-gray-100 border mx-auto w-100 pb-10 pt-5">
      <h1 className="font-bold text-3xl">TODO-LIST</h1>
      <div className="pt-10">
        <div className="flex justify-center gap-5">
          <input
            className="border rounded px-5 py-2 bg-white outline-none "
            value={text}
            onChange={handletext}
            type="text"
            placeholder="What to do Add this list"
          />
          <button
            onClick={handleTodo}
            className={`border rounded px-5 cursor-pointer 
    ${
      editIndex !== null ? "bg-green-500 text-white" : "bg-blue-500 text-white"
    }`}
          >
            {editIndex !== null ? "Save" : "Add Item"}
          </button>
        </div>
        {todolist.map((item, id) => {
          return (
            <ul
              key={id}
              className="flex justify-between items-center px-6 mt-2 mx-2 bg-white rounded mb-2 border-1 border-gray-300"
            >
              <li className="list-none text-xl break-words">{item}</li>
              <div className="flex gap-5">
                <li className="cursor-pointer" onClick={() => handleEdit(id)}>
                  <Edit size={20} color="green" />
                </li>
                <li className="cursor-pointer" onClick={() => deleteTodo(id)}>
                  <Trash2 size={20} color="red" />
                </li>
              </div>
            </ul>
          );
        })}
      </div>
    </div>
  );
};

export default App;
