import React from 'react'
import { NavLink } from 'react-router-dom'
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

   const handleLogin = ()=>{
    navigate("/login");
    }

  return (
    <div>
      <nav
        className="navbar navbar-expand-sm navbar-dark bg-dark"
      >
        <div className="container">
            <NavLink className="navbar-brand" to="/home" ><img
              src="https://previews.123rf.com/images/valentint/valentint1704/valentint170400407/75401064-movie-icon-movie-website-button-on-white-background.jpg"
              class="img-fluid rounded-circle"
              style={{ width: "50px", height: "50px", objectFit: "cover" }} 
              alt=""
            />
            </NavLink>
            <button
                className="navbar-toggler d-lg-none"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapsibleNavId"
                aria-controls="collapsibleNavId"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="collapsibleNavId">
                <ul className="navbar-nav me-auto mt-2 mt-lg-0">
                    <li className="nav-item">
                        <NavLink className="nav-link active" to="/home" aria-current="page"
                            >Home
                            <span className="visually-hidden">(current)</span></NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/add">Add Movie</NavLink>
                    </li>
                   
                </ul>
                <form className="d-flex my-2 my-lg-0">
               
                <button
                    className="btn my-2 my-sm-0"
                    style={{backgroundColor:"#009688",color:"white"}}
                    type="submit"
                    onClick={handleLogin}
                >
                    <b>Logout</b>
                </button>
            </form>
            </div>
        </div>
      </nav>
      
    </div>
  )
}

export default Navbar
