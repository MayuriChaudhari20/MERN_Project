import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Update = () => {

  const {id} = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState({})

  useEffect(() => {
    axios.get(`http://localhost:4000/movie/${id}`)
      .then((resp) => {
        setMovie(resp.data)
      }).catch((err) => {
        console.log(err);
        
      });
  }, [])

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    axios.put(`http://localhost:4000/movie/${id}`, movie)
      .then(() => navigate('/home'))
      .catch((err) => console.log(err))
  }

  return (
    <>
      <div
        className="container py-1 m-1 bg-dark p-5" style={{color:"#1f1f1f",maxWidth:"1910px",minHeight:"820px"}}
      >
            <h2 className="text-center text-light m-5"><b>Update Movie...!!</b></h2>
        <div
          className="row justify-content-center align-items-center g-2"
        >
          <div className="col-7 p-1">
            <div className="card p-4">

              <div className="card-body text-center">
                <form onSubmit={handleSubmit}>
                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="name"
                                            id="formId1"
                                            placeholder=""
                                            value={movie.name}
                                            onChange={handleChange}
                                        />
                                        <label for="formId1">Name</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="content"
                                            id="formId1"
                                            placeholder=""
                                            value={movie.content}
                                            onChange={handleChange}
                                        />
                                        <label for="formId1">Content</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="imageUrl"
                                            id="formId1"
                                            placeholder=""
                                            value={movie.imageUrl}
                                            onChange={handleChange}
                                        />
                                        <label for="formId1">Image</label>
                                    </div>
                                    <div className="form-floating mb-3">
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="director"
                                            id="formId1"
                                            placeholder=""
                                            value={movie.director}
                                            onChange={handleChange}
                                        />
                                        <label for="formId1">Director</label>
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn"
                                        style={{backgroundColor:"#009688",color:"white"}}
                                    >
                                        <b>Update Movie</b>
                                    </button>
                </form>

              </div>
            </div>

          </div>

        </div>

      </div>




    </>
  )
}

export default Update