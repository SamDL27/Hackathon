import axios from 'axios'
import { config } from './config'

export async function register(first_name, last_name, email, password, mobile,birth) {
  try {
    
    const url = `${config.server}/user/register`

    
    const body = { first_name, last_name, email, password, mobile,birth }

   
    const response = await axios.post(url, body)

   
    return response.data
  } catch (ex) {
    console.log(`exception: `, ex)
  }
}

export async function login(email, password) {
  try {
    
    const url = `${config.server}/user/login`

   
    const body = { email, password }

   
    const response = await axios.post(url, body)

    
    return response.data
  } catch (ex) {
    console.log(`exception: `, ex)
  }
}
