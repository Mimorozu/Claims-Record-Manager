import { useState } from 'react'; /* the React tool for tracking values that change (what the user types) */
import { useNavigate } from 'react-router-dom'; /* a React Router tool that lets you redirect the user to another page programmatically (after a successful login, send them to /dashboard) */
import users from '../data/users'; /* fake user */
import './LoginPage.css'; /* the styles for this page - uncomment when the file is made */


function LoginPage() {
  /* state varibales to catch user input from login tile */
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate() // function created to send send user where you want like clicking a link ex. navigate('/dashboard')

  //if-else statement function to handle the login
  function attemptLogin(loginEmail, loginPassword) {
    const match = users.find( /* loops through users.js array */
      (u) => u.email === loginEmail && u.password === loginPassword /* finds a user where email and password match */
    );
    if (match) {
      localStorage.setItem('currentUser', JSON.stringify(match)); // save the user to the browser in JSON + navigate to dashboard
      navigate('/dashboard');
    } else {
      setError('Invalid email or password'); // set error variable to this string (use state)
    }

  }

  function handleLogin() {
    attemptLogin(email, password);
  }

  function handleLoginGuest(){
    setEmail('demo@worktops.com')
    setPassword('demo1234')
    attemptLogin('demo@worktops.com', 'demo1234') // check credentials directly — state from setEmail/setPassword above won't be updated until next render
  }

  return (
    <div className="login-background" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/loginBackground.jpg)` }}>
      <div className="login-wrapper">
        <div className="login-tile">
          <div className="login-tile-header">
            <h2>User Login</h2>
            <span>Sign into your account</span>
            {error && <div className="login-error">{error}</div>} {/* a condidtional render to appear if error becomes true */}
          </div>
          {/* input fields for user */}
          <div className="login-tile-fields">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // updates live global variable with each character
              placeholder="Email Address"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // updates live global variable with each character
              placeholder="Password"
            />
          </div>
          <div className="login-btn-group">
            <button className="login-btn" onClick={handleLogin}>
              Sign in
            </button>
            <div className="login-divider"><span>or</span></div>
            <button className="login-guest-btn" onClick={handleLoginGuest}>
              Continue as Guest
            </button>
          </div>
        </div>

      </div>

    </div >
  )
}
export default LoginPage;