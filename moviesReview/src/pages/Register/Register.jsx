import Navbar from "../../components/Navbar";
import "./Register.css";
import React, { useState } from 'react'
import './Register.css'
import { register } from '../../services/users'
import { toast } from 'react-toastify'
import { Link, useNavigate } from 'react-router-dom'
function Register() {

  const [first_name, setFirstName] = useState('')
  const [last_name, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setPhone] = useState('')
  
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const[birth,setbirth]=useState('')
  // get navigate function reference
  const navigate = useNavigate()

  const onRegister = async () => {
    if (first_name.length == 0) {
      toast.warning('please enter first name')
    } else if (last_name.length == 0) {
      toast.warning('please enter last name')
    } else if (email.length == 0) {
      toast.warning('please enter email')
    } else if (mobile.length == 0) {
      toast.warning('please enter phone number')
    } else if (password.length == 0) {
      toast.warning('please enter password')
    } else if (confirmPassword.length == 0) {
      toast.warning('please confirm password')
    } else if (password != confirmPassword) {
      toast.warning('password does not match')
    } else if (birth.length == 0) {
      toast.warning('please enter birth')
    } else {
      const response = await register(
        first_name,
        last_name,
        email,
        password,
        mobile,
        birth
      )
      if (response['status'] === 'success') {
        toast.success('Successfully registered user')

        // go to the Login page
        navigate('/')
      } else {
        toast.error(response['error'])
      }
    }
  }
  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Sign Up</h2>
        
        <div class="row">
          <div class="col">
            <label htmlFor="">First Name</label>
            <input
             onChange={(e) => setFirstName(e.target.value)}
              type="text"
              class="form-control"
              placeholder="John"
              aria-label="First name"
            />
          </div>
          <div class="col">
            <label htmlFor="">Last Name</label>
            <input
             onChange={(e) => setLastName(e.target.value)}
              type="text"
              class="form-control"
              placeholder="Doe"
              aria-label="Last name"
            />
          </div>
        </div>
        <div class="col">
            <label htmlFor="">Email Address</label>
            <input 
            onChange={(e) => setEmail(e.target.value)}
            type="email" 
          className="form-control" 
          placeholder="john@mail" 
          aria-label="Email"/>
          </div>
          <div class="col">
             <label htmlFor="">Phone Number</label>
             <input
              onChange={(e) => setPhone(e.target.value)}
            type="tel"
            className="form-control"
            placeholder="+1234567890"
            aria-label="Phone Number"
          />
          </div>
          <div class="col">
            <label htmlFor="">Date Of Birth</label>
            <input 
              onChange={(e) => setbirth(e.target.value)}
            type="date" 
          className="form-control" 
          placeholder="Date of Birth" 
          aria-label="Date of Birth"/>
          </div> 
          <div class="col">
            <label htmlFor="">Password</label>
            <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="form-control"
            placeholder="*********"
            aria-label="Password"
          />
          </div>
          
          <div class="col">
            <label htmlFor="">Confirm Password</label>
            <input
              onChange={(e) => setConfirmPassword(e.target.value)}
            type="password"
            className="form-control"
            placeholder="*********"
            aria-label="Confirm Password"
          />
          <div>
          Already have an account? <Link to='/'>Login here</Link>
        </div>
          </div>
            <button 
             onClick={onRegister}
            className="btn btn-primary w-100 mt-3" >
          Register
        </button>
      </div>
      
    </div>
  );
}

export default Register;
