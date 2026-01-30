import React, { useState } from 'react';
import './UserList.css';

const UserList = ({
    users,
    loading,
    error,
    onEdit,
    onDelete,
    onRefresh,
    onSearch
}) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        onSearch(value);
    };

    const getRoleColor = (role) => {
        switch (role) {
            case 'admin': return '#e74c3c';
            case 'moderator': return '#f39c12';
            default: return '#3498db';
        }
    };

    const getStatusColor = (isActive) => {
        return isActive ? '#27ae60' : '#95a5a6';
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading users...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <div className="error-icon">!</div>
                <p className="error-message">{error}</p>
                <button onClick={onRefresh} className="btn btn-primary">
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="user-list-container">
            <div className="list-header">
                <h2 className="list-title">
                    Users ({users.length})
                </h2>

                <div className="list-controls">

                    <button onClick={onRefresh} className="btn btn-icon" title="Refresh">
                        Refresh
                    </button>
                </div>
            </div>

            {users.length === 0 ? (
                <div className="empty-state">
                    <p>No users found. {searchTerm && 'Try a different search.'}</p>
                </div>
            ) : (
                <div className="table-container">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Age</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Created</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (
                                <tr key={user._id} className="table-row">
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.age || '-'}</td>
                                    <td>
                                        <span
                                            className="role-badge"
                                            style={{ backgroundColor: getRoleColor(user.role) }}
                                        >
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <span
                                            className="status-badge"
                                            style={{ backgroundColor: getStatusColor(user.isActive) }}
                                        >
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td>
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                onClick={() => onEdit(user)}
                                                className="btn-action btn-edit"
                                                title="Edit"
                                            >
                                                ✏️
                                            </button>
                                            <button
                                                onClick={() => onDelete(user._id)}
                                                className="btn-action btn-delete"
                                                title="Delete"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default UserList;