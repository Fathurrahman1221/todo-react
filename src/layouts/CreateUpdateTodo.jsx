import { useEffect, useRef } from "react";

const CreateUpdateTodo = ({
  todos,
  setTodo,
  indexEdit,
  todoToEdit,
  cancelEdit,
}) => {
  const inputRef = useRef();

  useEffect(() => {
    if (indexEdit !== null && todoToEdit) {
      inputRef.current.value = todoToEdit.title;
      inputRef.current.focus();
    } else {
      inputRef.current.value = "";
    }
  }, [indexEdit, todoToEdit]);

  const handleTodo = () => {
    const currentInput = inputRef.current.value.trim();
    if (!currentInput) {
      alert("Input tidak boleh kosong!");
      return;
    }

    if (indexEdit !== null) {
      const updatedTodos = todos.map((todo, index) => {
        if (index === indexEdit) {
          return { ...todo, title: currentInput };
        }
        return todo;
      });
      setTodo(updatedTodos);
    } else {
      const newTodo = { title: currentInput, isDone: false };
      setTodo([...todos, newTodo]);
    }

    cancelEdit();
  };

  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          className="flex-grow p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-shadow"
          type="text"
          placeholder="Tambah atau edit tugas..."
        />
        <button
          onClick={handleTodo}
          className="px-6 py-3 font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors">
          {indexEdit !== null ? "Edit" : "Tambah"}
        </button>
        {indexEdit !== null && (
          <button
            onClick={cancelEdit}
            className="px-4 py-3 font-semibold text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors">
            Batal
          </button>
        )}
      </div>
    </div>
  );
};

export default CreateUpdateTodo;
