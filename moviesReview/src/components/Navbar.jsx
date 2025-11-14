import React, { Children } from "react"
import { Link } from "react-router-dom"

function Navbar({children}) {
  
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/home">
          MoviesReview
        </Link>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav w-100 d-flex justify-content-around">
            <li className="nav-item">
              <Link className="nav-link" to="/home/allMovies">
                All Movies
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/home/allReviews">
                All Reviews
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/home/sharedWithMe">
                Share With Me
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/home/editProfile">
                Edit Profile
              </Link>
            </li>
             <li className="nav-item">
              <Link className="nav-link" to="/home/myReviews">
                My Reviews
              </Link>
            </li>
            
            <li className="nav-item">
              <Link className="nav-link" to="/home/changePassword">
                Change Password
              </Link>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link text-white"
              
              >Logout</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    {children}
   
</>
  )
}

export default Navbar;