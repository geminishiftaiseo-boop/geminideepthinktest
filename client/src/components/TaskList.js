import React from 'react';

// Bug 6: Component doesn't handle null/undefined props
const TaskList = ({ tasks, onDelete }) => {
  // Bug 7: No key prop in map iteration
  return (
    <div className="task-list">
      <h2>Your Tasks</h2>
      {tasks.map(task => (
        <div className="task-item">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          {/* Bug 8: onClick handler called immediately instead of on click */}
          <button onClick={onDelete(task._id)}>Delete</button>
          {/* Bug 9: Accessing potentially undefined property without check */}
          <span className="priority">{task.priority.level}</span>
        </div>
      ))}
    </div>
  );
};

export default TaskList;