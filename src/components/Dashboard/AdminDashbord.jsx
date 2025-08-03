import React, { useState } from "react";
import { FaUsers, FaTasks, FaBell, FaChartPie, FaPlus } from "react-icons/fa";
import { MdOutlineDashboard } from "react-icons/md";

const AdminDashboard = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Zayed Khan", role: "User", active: true },
    { id: 2, name: "John Doe", role: "User", active: false },
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, title: "Review Reports", assignedTo: "Zayed", status: "Pending" },
  ]);

  const addUser = () => {
    const name = prompt("Enter User Name:");
    if (name) {
      setUsers([...users, { id: Date.now(), name, role: "User", active: true }]);
    }
  };

  const addTask = () => {
    const title = prompt("Enter Task Title:");
    const assignedTo = prompt("Assign to:");
    if (title && assignedTo) {
      setTasks([...tasks, { id: Date.now(), title, assignedTo, status: "Pending" }]);
    }
  };

  const toggleUserStatus = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, active: !u.active } : u));
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === "Completed" ? "Pending" : "Completed" } : t));
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col p-4">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <MdOutlineDashboard className="text-blue-500" /> Admin Panel
        </h2>
        <nav className="flex flex-col gap-4">
          <a href="#" className="hover:text-blue-500">Dashboard</a>
          <a href="#" className="hover:text-blue-500">Users</a>
          <a href="#" className="hover:text-blue-500">Tasks</a>
          <a href="#" className="hover:text-blue-500">Reports</a>
        </nav>
      </aside>

      <div className="flex-1 p-4 sm:p-6">
        {/* Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <p className="font-bold">Total Users: {users.length}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <p className="font-bold">Active Users: {users.filter(u => u.active).length}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <p className="font-bold">Total Tasks: {tasks.length}</p>
          </div>
        </div>

        {/* User Management */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="flex items-center gap-2 font-semibold"><FaUsers /> User Management</h3>
            <button onClick={addUser} className="flex items-center gap-2 bg-blue-500 text-white px-3 py-2 rounded"><FaPlus /> Add</button>
          </div>
          <ul>
            {users.map(u => (
              <li key={u.id} className="flex justify-between p-3 bg-gray-50 rounded mb-2">
                {u.name} ({u.role})
                <button onClick={() => toggleUserStatus(u.id)} className={`px-3 py-1 rounded ${u.active ? "bg-green-200" : "bg-red-200"}`}>
                  {u.active ? "Active" : "Inactive"}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Task Management */}
        <div className="bg-white rounded-2xl shadow-md p-5 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="flex items-center gap-2 font-semibold"><FaTasks /> Task Management</h3>
            <button onClick={addTask} className="flex items-center gap-2 bg-purple-500 text-white px-3 py-2 rounded"><FaPlus /> Add Task</button>
          </div>
          <ul>
            {tasks.map(t => (
              <li key={t.id} className="flex justify-between p-3 bg-gray-50 rounded mb-2">
                <div>{t.title} - <span className="text-sm text-gray-600">({t.assignedTo})</span></div>
                <button onClick={() => toggleTaskStatus(t.id)} className={`px-3 py-1 rounded ${t.status === "Completed" ? "bg-green-200" : "bg-yellow-200"}`}>
                  {t.status}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="flex items-center gap-2 font-semibold mb-3"><FaBell /> Notifications</h3>
          <button onClick={() => alert("Notification Sent!")} className="bg-red-500 text-white px-4 py-2 rounded">Send Notification</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
