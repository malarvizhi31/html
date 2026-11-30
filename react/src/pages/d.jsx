function Dashboard({ user, onLogout }) {
    return (
        <div>
            <h1>Welcome to Dashboard</h1>
            <h2>Hello, {user}</h2>
            <button onClick={onLogout}>Logout</button>
        </div>
    );
}

export default Dashboard;