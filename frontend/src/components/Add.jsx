import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Add = () => {

    const navigate = useNavigate()
    const [movie, setMovie] = useState({})


    const handleChange = (e) => {
        setMovie({ ...movie, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        axios.post('http://localhost:4000/movie/add', movie)
            .then(() => navigate('/home'))
            .catch((err) => console.log(err))
    }

    return (
        <>
            <div
                class="container py-1 m-1 bg-dark p-5" style={{color:"#1f1f1f",maxWidth:"1910px",minHeight:"820px"}}
            >    <h2 className="text-center text-light m-5"><b>Add Movie...!!</b></h2>

                <div
                    class="row justify-content-center align-items-center g-2"
                >
                    <div class="col-7 p-1">
                        <div class="card p-4">

                            <div class="card-body text-center">
                                <form onSubmit={handleSubmit}>
                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            name="name"
                                            id="formId1"
                                            placeholder=""
                                            value={movie.name}
                                            onChange={handleChange}
                                            required
                                        />
                                        <label for="formId1">Name</label>
                                    </div>

                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            name="content"
                                            id="formId1"
                                            placeholder=""
                                            value={movie.content}
                                            onChange={handleChange}
                                            required
                                        />
                                        <label for="formId1">Content</label>
                                    </div>

                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            name="imageUrl"
                                            id="formId1"
                                            placeholder=""
                                            value={movie.imageUrl}
                                            onChange={handleChange}
                                            required
                                        />
                                        <label for="formId1">Image</label>
                                    </div>
                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            name="director"
                                            id="formId1"
                                            placeholder=""
                                            value={movie.director}
                                            onChange={handleChange}
                                            required
                                        />
                                        <label for="formId1">Director</label>
                                    </div>
                                    <button
                                        type="submit"
                                        class="btn"
                                        style={{backgroundColor:"#009688",color:"white"}}
                                    >
                                        <b>Add Movie</b>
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

export default Add
