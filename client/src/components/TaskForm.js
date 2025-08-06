import React, { useState } from 'react';

const TaskForm = ({ onAdd }) => {
  // Bug 10: State not properly initialized
  const [title, setTitle] = useState();
  const [description, setDescription] = useState();

  const handleSubmit = (e) => {
    // Bug 11: Missing e.preventDefault()
    
    // Bug 12: No validation before submitting
    const newTask = {
      title,
      description,
      // Bug 13: Date will be string, not Date object
      createdAt: new Date()
    };
    
    onAdd(newTask);
    
    // Bug 14: Typo in function name
    setTilte('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        // Bug 15: Wrong event property
        onChange={(e) => setTitle(e.value)}
      />
      <textarea
        placeholder="Task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      {/* Bug 16: Button type not specified */}
      <button>Add Task</button>
    </form>
  );
};

export default TaskForm;