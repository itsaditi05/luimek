import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const { token, setToken } = useContext(ShopContext);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    // --- 👑 ADMIN LOGIN LOGIC ---
    if (email === "admin@luimek.com" && password === "admin123") {
        // Special Admin Token
        const adminToken = "admin_access_token_secure";
        setToken(adminToken);
        localStorage.setItem('token', adminToken);
        localStorage.setItem('role', 'admin'); // ✅ Role save kiya
        
        navigate('/admin'); // ✅ Admin Panel par bhejo
        return;
    }

    // --- NORMAL USER LOGIC ---
    // (Yahan backend API call aayega baad mein)
    
    // Normal Token
    const userToken = "user_logged_in_12345";
    setToken(userToken);
    localStorage.setItem('token', userToken);
    localStorage.setItem('role', 'user'); // ✅ Role User save kiya

    navigate('/'); // ✅ Home page par bhejo
  }

  // ... (Baaki poora code same rahega) ...
  // Bas 'return' ke andar form wahi rahega.
  
  // (Agar pura code chahiye toh bataiye, par upar wala logic main hai)
  
  useEffect(() => {
    if (token) {
        // Agar pehle se admin hai toh wahi bhejo
        if(localStorage.getItem('role') === 'admin') {
            navigate('/admin');
        } else {
            navigate('/');
        }
    }
  }, [token, navigate]);

  return (
      // ... (Aapka purana JSX code waisa hi rahega)
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{currentState}</h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full"></div>
        </div>

        <form onSubmit={onSubmitHandler} className="flex flex-col gap-4" autoComplete="off">
          
          {currentState === 'Sign Up' && (
            <input 
              type="text" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition" 
              placeholder="Full Name" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input 
            type="email" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition" 
            placeholder="Email Address" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="off"
            name="email_new_field" 
          />
          
          <input 
            type="password" 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black transition" 
            placeholder="Password" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            name="password_new_field"
          />

          <div className="w-full flex justify-between text-sm mt-[-8px]">
            <p className="cursor-pointer text-gray-500 hover:text-black">Forgot Password?</p>
            {currentState === 'Login' ? (
              <p onClick={() => setCurrentState('Sign Up')} className="cursor-pointer font-bold text-yellow-600 hover:text-yellow-700 transition">
                Create Account
              </p>
            ) : (
              <p onClick={() => setCurrentState('Login')} className="cursor-pointer font-bold text-yellow-600 hover:text-yellow-700 transition">
                Login Here
              </p>
            )}
          </div>

          <button className="bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition active:scale-95 mt-4">
            {currentState === 'Login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

      </div>
    </div>
  );
}

export default Login;