import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeUser } from '../Redux/slice/userSlice'

function SavedProfiles() {

    const dispatch = useDispatch()

    const savedUsers = useSelector(
        state => state.userReducer.savedUsers
    )

    return (
        <div className="container mt-4">

            <h2 className="text-center mb-4">Saved Profiles</h2>

            <div className="row">

                {savedUsers.length === 0 ? (

                    <h5 className="text-center text-muted">No Saved Profiles</h5>

                ) : (

                    savedUsers.map(user => (

                        <div className="col-md-4 mb-4" key={user.login.uuid}>

                            <div className="card shadow text-center p-3">

                                <img src={user.picture.large} width="120" height="120"
                                    className="rounded-circle mx-auto my-3" alt="user"/>

                                <h5>{user.name.first} {user.name.last}</h5>

                                <button className="btn btn-danger mt-2" onClick={() => dispatch(removeUser(user.login.uuid))}>
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>
    )
}

export default SavedProfiles