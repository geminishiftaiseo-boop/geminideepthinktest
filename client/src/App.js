import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Bug 1: useEffect dependency array is missing, causing infinite loop
  useEffect(() => {
    fetchTasks();
  });

  // Bug 2: Async function without proper error handling
  const fetchTasks = async () => {
    const response = await fetch('/api/tasks');
    const data = await response.json();
    setTasks(data);
    setLoading(false);
  };

  // Bug 3: State mutation instead of creating new array
  const addTask = (task) => {
    tasks.push(task);
    setTasks(tasks);
  };

  // Bug 4: Wrong variable name in filter
  const deleteTask = (id) => {
    const newTasks = tasks.filter(task => tasks.id !== id);
    setTasks(newTasks);
  };

  // Bug 5: Missing key prop in map
  return (
    <div className="App">
      <h1>Task Manager</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <TaskForm onAdd={addTask} />
          <TaskList 
            tasks={tasks} 
            onDelete={deleteTask}
          />
        </>
      )}
    </div>
  );
}

export default App;