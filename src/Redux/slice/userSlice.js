
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'


export const fetchRandomUser = createAsyncThunk(
    'users/fetchRandomUser',
    async () => {
        const response = await axios.get('https://randomuser.me/api/')
        return response.data.results[0]
    }
)


const userSlice = createSlice({
    name: 'users',
    initialState: {
        users: [],
        savedUsers: [],
        loading: false,
        error: null
    },

    reducers: {


        saveUser: (state, action) => {
            const exists = state.savedUsers.find(user => user.login.uuid === action.payload.login.uuid)

            if (!exists) {
                state.savedUsers.push(action.payload)
            }
        },
        
        removeUser: (state, action) => {
            state.savedUsers = state.savedUsers.filter(user => user.login.uuid !== action.payload)
        },

        clearUsers: (state) => {
            state.users = []
        }
    },

    extraReducers: (builder) => {

        builder
            .addCase(fetchRandomUser.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(fetchRandomUser.fulfilled, (state, action) => {
                state.loading = false
                state.users.push(action.payload)
            })

            .addCase(fetchRandomUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})


export const {saveUser,removeUser,clearUsers} = userSlice.actions

export default userSlice.reducer
