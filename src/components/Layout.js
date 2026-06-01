import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Layout.css';

//defines the layout component with a prop. prop represent whateve gets placed between <layout> in App.js
function Layout({ children }) {

    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const user = JSON.parse(localStorage.getItem('currentUser'));

    function navTo(path) {
        navigate(path);
        setSidebarOpen(false);
    }

    // funtion to handle the logout
    function handleLogout() {
        localStorage.removeItem('currentUser');
        navigate('/login');
    }

    // this checks which nav link is currently active so we can use the URL to toggle using truthy or falsy
    function isActive(path) {
        return location.pathname === path;
    }


    return (
        <div className="app-shell">

            <div className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />

            <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-brand">
                    <h1>Worktop Claims</h1>
                    <p>Management System</p>
                </div>

                {/* nav within the side bar */}
                <nav className="sidebar-nav">
                    <button
                        className={isActive('/dashboard') ? 'nav-item active' : 'nav-item'}
                        onClick={() => navTo('/dashboard')}
                    >
                        Dashboard
                    </button>

                    <button
                        className={isActive('/claims') ? 'nav-item active' : 'nav-item'}
                        onClick={() => navTo('/claims')}
                    >
                        Claims
                    </button>

                    <button
                        className={isActive('/claims/new') ? 'nav-item active' : 'nav-item'}
                        onClick={() => navTo('/claims/new')}
                    >
                        New Claim
                    </button>
                </nav>

                {/* Sidebar footer */}
                <div className="sidebar-footer">
                    <div className="sidebar-user">
                        <div className="user-avatar">
                            {user?.name?.charAt(0)} {/* displays the first letter of the user info... ? to stop it crashing if no value */}
                        </div>
                        <div className="user-info">
                            <p className="user-name">{user?.name}</p> {/* displays user info... ? means is value exists */}
                            <p className="user-role">{user?.role}</p> {/* displays user info... ? means is value exists */}
                        </div>
                    </div>
                    {/*handles logout*/}
                    <button className="logout-btn" onClick={handleLogout}> {/* function to handle logout */}
                        Sign out
                    </button>
                </div>
            </aside>

            <div className="main-area">
                <header className="top-header">
                    <button className="hamburger-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
                        <span /><span /><span />
                    </button>
                    <h2 className="page-title">
                        {location.pathname === '/dashboard' && 'Dashboard'}
                        {location.pathname === '/claims' && 'Claims'}
                        {location.pathname === '/claims/new' && 'New Claim'}
                    </h2>
                </header>

                {/* {children} will render whatever was wrapped in this <Layout> template */}
                <main className="main-content">
                    {children}
                </main>
            </div>

        </div>
    );
}

export default Layout;