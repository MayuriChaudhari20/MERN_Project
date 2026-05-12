import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

const Home = () => {
  const [movies, setMovie] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/movie')
      .then((res) => {
        setMovie(res.data);
      }).catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <div className="container bg-dark  py-1 m-2" style={{maxWidth:"1895px",minHeight:"820px"}}  >
        <div className="row justify-content-center align-items-stretch row-cols-1 row-cols-md-3 g-4">
          {
            movies.map((movie) => (
              <div className="col" key={movie._id}>
                <div
                  className="card text-center h-100 d-flex flex-column"
                  style={{
                    backgroundColor: "#1f1f1f",
                    color: "#e0e0e0",
                    border: "1px solid #333",
                  }}
                >
                  <div style={{ height: "250px", backgroundColor: "#000" }}>
                    <img
                      className="card-img-top"
                      src={movie.imageUrl}
                      alt={movie.name}
                      style={{
                        height: "100%",
                        width: "100%",
                        objectFit: "contain",
                        padding: "10px",
                      }}
                    />
                  </div>

                  <div className="card-body d-flex flex-column" style={{ padding: "16px" }}>
                    <h4 className="card-title">{movie.name}</h4>
                    <p
                      className="card-text"
                      style={{
                        flexGrow: 1,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {movie.content}
                    </p>
                    <h5>Directed By : {movie.director}</h5>
                    <NavLink
                      type="button"
                      className="btn mt-3"
                      style={{
                        backgroundColor: "#009688",
                        color: "white",
                        border: "none",
                      }}
                      to={`/${movie._id}`}
                    >
                      <b>Read More</b>
                    </NavLink>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </>
  );
}

export default Home;
