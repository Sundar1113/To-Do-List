import { useState } from "react";

function Todo() {
  const [user, setUser] = useState("");
  const [taskName, setTaskName] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");

  const [tasks, setTasks] = useState([]);

  const today = new Date().toISOString().split("T")[0];

  const addTask = () => {
    if (
      !user.trim() ||
      !taskName.trim() ||
      !taskDesc.trim() ||
      !date
    )
      return;

    setTasks([
      ...tasks,
      {
        user,
        taskName,
        taskDesc,
        date,
      },
    ]);

    setTaskName("");
    setTaskDesc("");
    setDate("");
  };

  const deleteTask = (userName, index) => {
    const updatedTasks = tasks.filter(
      (t, i) => !(t.user === userName && i === index)
    );
    setTasks(updatedTasks);
  };

  // Search by user / task name / description
  const filteredTasks = search
    ? tasks.filter(
        (t) =>
          t.user.toLowerCase().includes(search.toLowerCase()) ||
          t.taskName.toLowerCase().includes(search.toLowerCase()) ||
          t.taskDesc.toLowerCase().includes(search.toLowerCase())
      )
    : tasks;

  // Group by user
  const groupedTasks = filteredTasks.reduce((acc, task) => {
    acc[task.user] = acc[task.user] || [];
    acc[task.user].push(task);
    return acc;
  }, {});

  return (
    <div className="container">
      <h1>Todo List</h1>

      {/* Search Section */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search by user, task name or description"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Add Task Section */}
      <div className="input-section">
        <input
          type="text"
          placeholder="User Name"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="text"
          placeholder="Task Name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <textarea
          placeholder="Task Description"
          value={taskDesc}
          onChange={(e) => setTaskDesc(e.target.value)}
        />

        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Display Section */}
      {Object.keys(groupedTasks).length === 0 ? (
        <p className="no-task">No such task</p>
      ) : (
        Object.keys(groupedTasks).map((userName) => (
          <div key={userName} className="user-group">
            <h3>{userName}</h3>

            <ul className="todo-list">
              {groupedTasks[userName].map((t, index) => (
                <li key={index}>
                  <div>
                    <strong>Task Name:</strong> {t.taskName} <br />
                    <strong>Description:</strong> {t.taskDesc} <br />
                    <strong>Date:</strong> {t.date}
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(userName, index)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}

export default Todo;
