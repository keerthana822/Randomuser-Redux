import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRandomUser, saveUser, clearUsers } from '../Redux/slice/userSlice'

function Home() {

    const dispatch = useDispatch()

    const { users, error, savedUsers } = useSelector(
        state => state.userReducer
    )

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">Random User Generator</h2>

            <div className="text-center mb-4">

                <button className="btn btn-primary me-2" onClick={() => dispatch(fetchRandomUser())}>
                    Generate User
                </button>
                <button className="btn btn-danger" onClick={() => dispatch(clearUsers())}>
                    Clear Users
                </button>



                <div className='m-5'>
                    {error && <p className="text-danger text-center">{error}</p>}

                    {users.length === 0 && (
                        <p className="text-center">No users generated yet!</p>
                    )}
                </div>
            </div>



            <div className="row">

                {users.map((user, index) => (
                    <div className="col-md-4 mb-4" key={user.login.uuid}>

                        <div className="card p-3 text-center shadow">

                            <h6>Sl. No: {index + 1}</h6>

                            <img src={user.picture.large} width="120" height="120"
                                className="rounded-circle mx-auto my-3" alt="User" />

                            <h5> {user.name.first} {user.name.last} </h5>

                            <p>{user.email}</p>

                            <p>Gender: {user.gender}</p>

                            <p>Country: {user.location.country}</p>

                            <button className="btn btn-success"
                                onClick={() => {
                                    const exists = savedUsers.some(
                                        saved => saved.login.uuid === user.login.uuid
                                    )

                                    if (!exists) {
                                        dispatch(saveUser(user))
                                        alert("User Saved Successfully!")
                                    } else {
                                        alert("User Already Saved!")
                                    }
                                }}>
                                Save
                            </button>

                        </div>

                    </div>
                ))}
            </div>

        </div>
    )
}

export default Home