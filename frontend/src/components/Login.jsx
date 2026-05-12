import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
const [user, setUser] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/user/login", user);
      if (res.data.message === "Login successful!") {
        // alert("Login successful!");
        navigate("/home"); // ✅ Redirect to home
      } else {
        alert("Invalid credentials!");
      }
    } catch (err) {
      alert("Login failed!");
    }
  };
  

  return (
    // <div classNameName="login-page">
    //   <h2>Login</h2>
    //   <form onSubmit={handleSubmit}>
    //     <input name="username" placeholder="Username" onChange={handleChange} required />
    //     <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
    //     <button type="submit">Login</button>
    //   </form>
    // </div>

    <div
        className="container py-1 m-2 bg-dark p-7" style={{color:"#1f1f1f",maxWidth:"1900px",minHeight:"890px"}}
    >
        <h2 className="text-center text-light m-5"><b>Login with us...!!</b></h2>
        <div
            className="row justify-content-center align-items-center g-2"
        >
            <div className="col-6 text-center p-4">
                <div className="card p-4">
                <div className="card-body text-center">
                    <form onSubmit={handleSubmit}>
                        <div className="form-floating mb-3">
                            <input
                                type="text"
                                className="form-control"
                                name="username"
                                id="formId1"
                                placeholder=""
                                onChange={handleChange}
                                required
                            />
                            <label for="formId1">Username</label>
                        </div>

                        <div className="form-floating mb-3">
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                id="formId1"
                                placeholder=""
                                onChange={handleChange}
                                required
                            />
                            <label for="formId1">Password</label>
                        </div>

                        <button
                            type="submit"
                            className="btn w-100 "
                            style={{backgroundColor:"#009688",color:"white"}}
                        >
                            <b>Login</b>
                        </button>
                        
                        
                    </form>
                </div>

            </div>
            
            </div>
            
        </div>
        
    </div>
    

    
  );
}

export default Login;
