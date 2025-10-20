import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import { useEffect } from 'react'

const Login = () => {

 const navigate = useNavigate();

  const [error, setError] = useState("");
  const [user, setUser] = useState({ email_id: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/user/login", user);
      const { user_type } = res.data;
      localStorage.setItem("userEmail",res.data.email_id)
      if (user_type === 'admin') {
        navigate('/admin'); // this will later be normalized to `/admin/`
      }
      else if(user_type === 'client'){
        navigate('/client')
      }
      else if(user_type==='employee')
        navigate('/employee')
    } catch {
      setError("invalid username or password");
    }
  };
   return (
    <div>
    <style>
      {
        `
        body {
  background: linear-gradient(to right, #f3f1ff, #f8f9fa);
}

.card {
  transition: transform 0.2s ease-in-out;
}

.card:hover {
  transform: translateY(-3px);
}
     
        `
      }
    </style>

    <div className="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
  <div className="card shadow-lg border-0 rounded-4 p-4" style={{ maxWidth: '420px', width: '100%' }}>
    <div className="text-center mb-4">
      <img src="/home/assets/images/bugzilla.png" alt="Logo" style={{ width: '160px' }} />
    </div>

    <h4 className="fw-bold text-dark mb-2 text-center">Hello! let's get started</h4>
    <h6 className="text-muted mb-4 text-center">Sign in to continue.</h6>

    {error && <p className="text-danger small mb-3">{error}</p>}

    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <input  type="email"   placeholder="Username"
          className="form-control form-control-lg rounded-3"
   onChange={(e) => setUser({ ...user, email_id: e.target.value })}    name="email_id"
        />
      </div>
      <div className="mb-3">
        <input
          type="password"
          placeholder="Password"
          className="form-control form-control-lg rounded-3"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          name="password"
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary btn-lg w-100 mb-3 rounded-3"
        style={{ background: 'linear-gradient(90deg, #7d5fff, #7eb6ff)', border: 'none' }}
      >
        SIGN IN
      </button>

      <div className="d-flex justify-content-between align-items-center small mb-3">
        <label className="text-muted">
          <input type="checkbox" className="me-2" /> Keep me signed in
        </label>
        <a href="#" className="text-primary">Forgot password?</a>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-lg w-100 d-flex align-items-center justify-content-center mb-3 rounded-3"
        style={{ backgroundColor: '#3b5998', border: 'none' }}
      >
        <i className="mdi mdi-facebook me-2"></i> Connect using Facebook
      </button>

      <p className="text-center text-muted mt-3">
        Don’t have an account? <a href="register.html" className="text-primary">Create</a>
      </p>
    </form>
  </div>
</div>

</div>
    
  )
}

export default Login