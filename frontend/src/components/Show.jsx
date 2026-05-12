import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, NavLink } from 'react-router-dom';

const Show = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:4000/movie/${id}`)
      .then((resp) => {
        setMovie(resp.data);
      }).catch((err) => {
        console.log(err);
      });
  }, [id]);

  
  const handleDelete = () => {
    axios.delete(`http://localhost:4000/movie/${id}`)
      .then(() => navigate('/home'))
      .catch((err) => console.log(err));
  };

  return (
    <div className="container bg-dark m-1 mt-1 p-4 d-flex justify-content-center align-items-start"
      style={{ paddingTop: "10px",maxWidth:"1910px",minHeight:"820px"}}  // 👈 this creates space from navbar
    >
      <div
        className="card text-center"
        style={{
          width: "100%",
          maxWidth: "380px",
          backgroundColor: "#fff",
          color: "#333",
          border: "1px solid #ccc",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 6px 12px rgba(0,0,0,0.3)"
        }}
      >
        {/* Image Section */}
        <div style={{
          backgroundColor: "#000",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "420px"
        }}>
          <img
            src={movie.imageUrl}
            alt={movie.name}
            style={{
              maxHeight: "100%",
              maxWidth: "100%",
              padding:"10px",
              objectFit: "contain"
            }}
          />
        </div>

        {/* Details */}
        <div className="card-body d-flex flex-column" style={{ padding: "20px" }}>
          <h4 className="card-title mb-2">{movie.name}</h4>
          <p className="card-text mb-4">{movie.content}</p>

          <div className="d-flex justify-content-center">
            <NavLink
              to={`/update/${movie._id}`}
              className="btn mx-2"
              style={{
                backgroundColor: "#009688",
                color: "white",
                border: "none"
              }}
            >
              <b>Update</b>
            </NavLink>
            <button
              onClick={handleDelete}
              className="btn mx-2"
              style={{
                backgroundColor: "#009688",
                color: "white",
                border: "none"
              }}
            >
              <b>Delete</b>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Show;
