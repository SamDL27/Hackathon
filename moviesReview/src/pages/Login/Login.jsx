
import React, { useState } from 'react'
import './Login.css'
import { toast } from 'react-toastify'
import { login } from '../../services/users'
import { Link, useNavigate } from 'react-router-dom'
function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

    const onLogin = async () => {
    if (email.length == 0) {
      toast.warning('please enter email')
    } else if (password.length == 0) {
      toast.warning('please enter password')
    } else {
      const response = await login(email, password)
      if (response['status'] == 'success') {
        toast.success('login successful')
        localStorage.setItem('token', response['data']['token'])
        localStorage.setItem('first_name', response['data']['firstName'])
        localStorage.setItem('last_name', response['data']['lastName'])

        
        navigate('properties')
      } else {
        toast.error(response['error'])
      }
    }
  }
    return(
       <div className="register-page">
      <div className="register-card">
        <h2>Sign In</h2>
        
        <div className="col">
            <label htmlFor="">Email Address</label>
            <input type="email" 
              onChange={(e) => {
              setEmail(e.target.value)
            }}
          className="form-control" 
          placeholder="john@mail" 
          aria-label="Email"/>
          </div>
          
         
          <div className="col">
            <label htmlFor="">Password</label>
            <input
             onChange={(e) => {
              setPassword(e.target.value)
            }}
            type="password"
            className="form-control"
            placeholder="*********"
            aria-label="Password"
          />
          </div>
          
          <div className='mb-3'>
         
          Don't have an account yet? <Link to='/register'>Register here</Link>
        </div>
            <button 
            onClick={onLogin}
            className="btn btn-primary w-100 mt-3" >
          Login
        </button>

        
      </div>
       </div>
      
    );
}
export default Login;