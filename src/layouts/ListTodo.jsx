const ListTodo = ({ todos, setTodo, handleEdit }) => {
  const deleteTodo = (currentIndex) => {
    const newTodo = todos.filter((_todo, index) => index !== currentIndex);
    setTodo(newTodo);
  };

  const toggleDone = (currentIndex) => {
    const updatedTodos = todos.map((todo, index) => {
      if (index === currentIndex) {
        return { ...todo, isDone: !todo.isDone };
      }
      return todo;
    });
    setTodo(updatedTodos);
  };

  return (
    <div>
      <ul className="space-y-3">
        {todos.map((todo, index) => (
          <li
            key={index}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg shadow-sm transition-all hover:shadow-md">
            <span
              className={`flex-grow text-lg ${
                todo.isDone ? "line-through text-gray-400" : "text-gray-800"
              }`}>
              {todo.title}
            </span>
            <div className="flex items-center gap-2 ml-4">
              <button
                onClick={() => toggleDone(index)}
                className={`px-4 py-2 text-sm font-medium text-white rounded-md transition-colors ${
                  todo.isDone
                    ? "bg-blue-500 hover:bg-blue-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}>
                {todo.isDone ? "Batal" : "Selesai"}
              </button>
              <button
                onClick={() => handleEdit(index)}
                className="px-4 py-2 text-sm font-medium text-white bg-yellow-500 rounded-md hover:bg-yellow-600 transition-colors">
                Edit
              </button>
              <button
                onClick={() => deleteTodo(index)}
                className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors">
                Hapus
              </button>
            </div>
          </li>
        ))}
      </ul>
      {todos.length === 0 && (
        <p className="text-center text-gray-500 mt-6">Semua tugas selesai!</p>
      )}
    </div>
  );
};

export default ListTodo;
