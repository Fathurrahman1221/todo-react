import { useState } from "react";
import CreateUpdateTodo from "../layouts/CreateUpdateTodo";
import ListTodo from "../layouts/ListTodo";

const TodoPage = () => {
  const [todos, setTodo] = useState([
    {
      title: "Memancing",
      isDone: false,
    },
  ]);

  const [indexEdit, setIndexEdit] = useState(null);
  const [todoToEdit, setTodoToEdit] = useState(null);

  const handleEdit = (index) => {
    setIndexEdit(index);
    setTodoToEdit(todos[index]);
  };

  const cancelEdit = () => {
    setIndexEdit(null);
    setTodoToEdit(null);
  };

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-start pt-10 font-sans">
      <div className="w-full max-w-lg p-6 bg-white rounded-xl shadow-md">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
          📝 Todo List
        </h1>
        <CreateUpdateTodo
          todos={todos}
          setTodo={setTodo}
          indexEdit={indexEdit}
          todoToEdit={todoToEdit}
          cancelEdit={cancelEdit}
        />
        <ListTodo todos={todos} setTodo={setTodo} handleEdit={handleEdit} />
      </div>
    </div>
  );
};

export default TodoPage;
