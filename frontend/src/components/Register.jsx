import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [user, setUser] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/user/register", user);
      alert("User registered successfully!");
      navigate("/login");
    } catch (err) {
      alert("Registration failed!");
    }
  };

 

  return (
   
    <div className="container py-1 m-2 bg-dark p-7" style={{color:"#1f1f1f",maxWidth:"1900px",minHeight:"890px"}}>
    <h2 className="text-center text-light m-5"><b>Register With Us...!!</b></h2>
      <div className="row justify-content-center align-items-center g-2">
        <div className="col-6 p-4">
          <div className="card p-4">
            <div className="card-body text-center">
              <form onSubmit={handleSubmit}>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    name="username"
                    id="usernameInput"
                    placeholder=""
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="usernameInput">Username</label>
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    id="emailInput"
                    placeholder=""
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="emailInput">Email</label>
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    id="passwordInput"
                    placeholder=""
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="passwordInput">Password</label>
                </div>

                <button type="submit" className="btn mx-3" style={{backgroundColor:"#009688",color:"white"}}>
                  <b>Register</b>
                </button>


                <h5 className="mt-3">You have already register: <a href="/login"
                    style={{color:"#009688"}}><b>Login</b></a></h5>
                

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
