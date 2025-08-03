import React, { useState } from "react";
import { FaUserCircle, FaTasks, FaBell, FaCog } from "react-icons/fa";
import { MdOutlineTaskAlt } from "react-icons/md";

const UserDashboard = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete Project Report", status: "Pending" },
    { id: 2, title: "Submit Assignment", status: "Completed" },
  ]);
  const [notifications, setNotifications] = useState([
    "Your password will expire in 5 days.",
    "New message from Admin.",
  ]);

  const addTask = () => {
    const title = prompt("Enter Task Title:");
    if (title) {
      setTasks([...tasks, { id: Date.now(), title, status: "Pending" }]);
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, status: task.status === "Completed" ? "Pending" : "Completed" } : task));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-white shadow-md p-4 sm:p-6 flex items-center gap-4">
        <FaUserCircle className="text-4xl text-gray-600" />
        <div>
          <h2 className="text-xl font-bold text-gray-800">Welcome back, Zayed!</h2>
          <p className="text-gray-500">Here's an overview of your account</p>
        </div>
      </header>

      <div className="flex-1 p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Stats */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <div className="flex items-center gap-3 mb-4">
            <MdOutlineTaskAlt className="text-3xl text-blue-500" />
            <h3 className="text-lg font-semibold">Your Stats</h3>
          </div>
          <p className="text-gray-600">Completed: {tasks.filter(t => t.status === "Completed").length}</p>
          <p className="text-gray-600">Active: {tasks.filter(t => t.status === "Pending").length}</p>
        </div>

        {/* Tasks */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="flex items-center gap-2 font-semibold"><FaTasks /> My Tasks</h3>
            <button onClick={addTask} className="bg-blue-500 text-white px-3 py-1 rounded">+ Task</button>
          </div>
          <ul className="space-y-3">
            {tasks.map(task => (
              <li key={task.id} className="flex justify-between p-3 bg-gray-50 rounded">
                <span>{task.title}</span>
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`px-3 py-1 text-sm rounded ${task.status === "Completed" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}
                >
                  {task.status}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <FaBell className="text-3xl text-red-500" />
            <h3 className="text-lg font-semibold">Notifications</h3>
          </div>
          <ul className="space-y-3">
            {notifications.map((note, i) => (
              <li key={i} className="p-3 bg-gray-50 rounded">{note}</li>
            ))}
          </ul>
        </div>

        {/* Profile */}
        <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col md:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <FaCog className="text-3xl text-purple-500" />
            <h3 className="text-lg font-semibold">Profile Settings</h3>
          </div>
          <button className="bg-blue-500 text-white py-2 rounded mb-2">Edit Profile</button>
          <button className="bg-gray-200 text-gray-700 py-2 rounded">Change Password</button>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
