import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import UserList from '../components/UserList';
import UserForm from '../components/UserForm';
import { userAPI } from '../services/api';

const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });
    const [deleteDialog, setDeleteDialog] = useState(false);
    const [formDialog, setFormDialog] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);
    const [editingUser, setEditingUser] = useState(null);
    const [search, setSearch] = useState('');

    const fetchUsers = async (searchTerm = '') => {
        try {
            setLoading(true);
            setError('');
            const response = await userAPI.getUsers(searchTerm);
            setUsers(response.data);
        } catch (err) {
            setError(err.message || 'Failed to fetch users');
            showNotification('Error fetching users', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const showNotification = (message, type = 'success') => {
        setNotification({ show: true, message, type });
        setTimeout(() => {
            setNotification({ show: false, message: '', type: '' });
        }, 3000);
    };

    const handleCreateUser = async (userData) => {
        try {
            const response = await userAPI.createUser(userData);
            showNotification(response.message || 'User created successfully');
            setFormDialog(false);
            fetchUsers(search);
        } catch (err) {
            showNotification(err, 'error');
        }
    };

    const handleUpdateUser = async (userData) => {
        try {
            const response = await userAPI.updateUser(editingUser._id, userData);
            showNotification(response.message || 'User updated successfully');
            setFormDialog(false);
            setEditingUser(null);
            fetchUsers(search);
        } catch (err) {
            showNotification(err, 'error');
        }
    };

    const handleDeleteUser = async () => {
        try {
            await userAPI.deleteUser(userToDelete);
            showNotification('User deleted successfully');
            setDeleteDialog(false);
            setUserToDelete(null);
            fetchUsers(search);
        } catch (err) {
            showNotification(err, 'error');
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setFormDialog(true);
    };

    const handleDelete = (id) => {
        setUserToDelete(id);
        setDeleteDialog(true);
    };

    const handleFormSubmit = (userData) => {
        if (editingUser) {
            handleUpdateUser(userData);
        } else {
            handleCreateUser(userData);
        }
    };

    const handleSearch = (searchTerm) => {
        setSearch(searchTerm);
        fetchUsers(searchTerm);
    };

    const handleRefresh = () => {
        fetchUsers(search);
    };

    return (
        <div className="dashboard">
            <header className="header">
                <h1 className="title">User Management System</h1>
                <p className="subtitle">Manage your users with full CRUD operations</p>
            </header>

            <main className="main-content">
                <div className="content-header">
                    <div>
                        <h2>User Dashboard</h2>
                        <p>Total Users: {users.length}</p>
                    </div>
                    <button
                        className="btn btn-primary btn-lg"
                        onClick={() => {
                            setEditingUser(null);
                            setFormDialog(true);
                        }}
                    >
                        + Add New User
                    </button>
                </div>

                <UserList
                    users={users}
                    loading={loading}
                    error={error}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onRefresh={handleRefresh}
                    onSearch={handleSearch}
                />
            </main>

            {/* Form Dialog */}
            {formDialog && (
                <div className="modal-overlay">
                    <div className="modal">
                        <div className="modal-content">
                            <UserForm
                                user={editingUser}
                                onSubmit={handleFormSubmit}
                                onCancel={() => {
                                    setFormDialog(false);
                                    setEditingUser(null);
                                }}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Dialog */}
            {deleteDialog && (
                <div className="modal-overlay">
                    <div className="modal modal-sm">
                        <div className="modal-content">
                            <h3>Confirm Delete</h3>
                            <p>Are you sure you want to delete this user? This action cannot be undone.</p>
                            <div className="modal-actions">
                                <button
                                    onClick={() => setDeleteDialog(false)}
                                    className="btn btn-secondary"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteUser}
                                    className="btn btn-danger"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Notification */}
            {notification.show && (
                <div className={`notification notification-${notification.type}`}>
                    {notification.message}
                </div>
            )}
        </div>
    );
};

export default Dashboard;