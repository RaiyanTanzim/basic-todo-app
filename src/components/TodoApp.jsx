import { useState } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function handleInputChange(e) {
    setTask(e.target.value);
  }

  function handleAddTask() {
    if (task.trim() !== "") {
      setTasks((prevTask) => [...prevTask, { id: Date.now(), text: task }]);
      setTask("");
    }
  }

  function handleDeleteTask(id) {
    const existingTasks = tasks.filter((task) => task.id !== id);
    setTasks(existingTasks);
  }

  return (
    <div className="max-w-screen-lg mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-4">Todo List App</h1>
      {/* input filed & button */}
      <div className="flex gap-3">
        <input
          value={task}
          onChange={handleInputChange}
          type="text"
          name="text"
          id="text"
          placeholder="Enter Your Task"
          className="border border-gray-600 p-2 rounded flex-grow"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-white cursor-pointer"
        >
          Add Task
        </button>
      </div>
      {/* show task */}
      <div>
        {tasks.length !== 0 ? (
          tasks.map((task, index) => {
            return (
              <ul key={index} className="m-4 space-y-4">
                <li className="bg-gray-100 rounded p-2 shadow-sm flex justify-between items-center">
                  <span>{task.text}</span>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-2  py-1 rounded cursor-pointer"
                  >
                    Delete
                  </button>
                </li>
              </ul>
            );
          })
        ) : (
          <p className="m-2 text-gray-600 ">No Task Yet. Add Some!</p>
        )}
      </div>
    </div>
  );
}
