import { useNavigate, useLocation } from 'react-router-dom'; // useNavigate lets us send user to a different page Uselocation tells us the current URL
import './Layout.css';

//defines the layout component with a prop. prop represent whateve gets placed between <layout> in App.js
function Layout({ children }) {

    const navigate = useNavigate(); // a function to send user where we want 
    const location = useLocation(); // an object to catch the current URL

    // get the logged in user from localStorage
    const user = JSON.parse(localStorage.getItem('currentUser'));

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
        <div className="app-shell"> {/* outermost wrapper */}

            <aside className="sidebar"> {/* side bar */}
                <div className="sidebar-brand">
                    <h1>Worktop Claims</h1>
                    <p>Management System</p>
                </div>

                {/* nav within the side bar */}
                <nav className="sidebar-nav">
                    <button
                        className={isActive('/dashboard') ? 'nav-item active' : 'nav-item'} // checks the URL to toggle css classes
                        onClick={() => navigate('/dashboard')} // arrow function to stop the function running on load.. needs a click
                    >
                        Dashboard
                    </button>

                    <button
                        className={isActive('/claims') ? 'nav-item active' : 'nav-item'} // checks the URL to toggle css classes
                        onClick={() => navigate('/claims')} // arrow function to stop the function running on load.. needs a click
                    >
                        Claims
                    </button>

                    <button
                        className={isActive('/claims/new') ? 'nav-item active' : 'nav-item'} // checks the URL to toggle css classes
                        onClick={() => navigate('/claims/new')} // arrow function to stop the function running on load.. needs a click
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
                    <h2 className="page-title">
                        {location.pathname === '/dashboard' && 'Dashboard'} {/* if a === b then render c */}
                        {location.pathname === '/claims' && 'Claims'} {/* if a === b then render c */}
                        {location.pathname === '/claims/new' && 'New Claim'} {/* if a === b then render c */}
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