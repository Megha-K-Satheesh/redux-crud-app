import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


 export const fetchUsers = createAsyncThunk("fetch-users", async () => {
  const response = await fetch("https://68ff11b6e02b16d1753c5028.mockapi.io/CrudRedux");
  const data = await response.json();
  return data;
});



export const createUsers = createAsyncThunk("create-user", async (userData, { rejectWithValue }) => {
  try {
   
    const response = await fetch("https://68ff11b6e02b16d1753c5028.mockapi.io/CrudRedux", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(" Failed to create user:", error);
    return rejectWithValue(error.message);
  }
});

 export const deleteUser = createAsyncThunk('delet-user',async(id,{rejectWithValue})=>{
                  try {
                    const response = await fetch(`https://68ff11b6e02b16d1753c5028.mockapi.io/CrudRedux/${id}`,{
                      method:'DELETE'
                    })

                    const result = await response.json();
                    return result
                  } catch (error) {
                   return rejectWithValue(error.message);
                  }
  })


 export const updateUser = createAsyncThunk("update-User",async({id,values},{rejectWithValue})=>{
    try {

      const response = await fetch(`https://68ff11b6e02b16d1753c5028.mockapi.io/CrudRedux/${id}`,{
        method:'PUT',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),})
      
      const result = await response.json()
        return result;

    } catch (error) {
      return rejectWithValue(error.message)
    }
 }) 
const userSlice = createSlice({
    name: "userReducer",
    initialState:{
        users:[],
        loading:false,
        error: null,
        searchTerm: ''
    },
    reducers:{
        setSearchTerm: (state, action)=>{
            state.searchTerm = action.payload
        }
    },
    extraReducers: (builder)=>{
        builder
        .addCase(createUsers.pending,(state)=> {state.loading = true})
        .addCase(createUsers.fulfilled,(state, action)=>{
            state.loading = false
            state.users.push(action.payload)
        })
        .addCase(createUsers.rejected,(state, action)=>{
            state.loading = false
            state.error = action.payload.message
        })



        .addCase(updateUser.pending,(state)=> {state.loading = true})
        
        .addCase(updateUser.fulfilled,(state, action)=>{
            state.loading = false
            state.users = state.users.map(user=>(
                user.id===action.payload.id ? action.payload : user
            ))
        })
        .addCase(updateUser.rejected,(state, action)=>{
            state.loading = false
            state.error = action.payload.message
        })



        .addCase(fetchUsers.pending,(state)=> {state.loading = true})

        .addCase(fetchUsers.fulfilled,(state, action)=>{
            state.loading = false
             state.users = action.payload
        })

        .addCase(fetchUsers.rejected,(state, action)=>{
            state.loading = false
            state.error = action.payload.message
        })


        
        .addCase(deleteUser.pending,(state)=> {state.loading = true})
        .addCase(deleteUser.fulfilled,(state, action)=>{
            const {id} = action.payload
            state.loading = false
            if (id) {
                state.users = state.users.filter(user=>id!==user.id)
            }
        })
        .addCase(deleteUser.rejected,(state, action)=>{
            state.loading = false
            state.error = action.payload.message
        })
    }
})


export default userSlice.reducer
export const { setSearchTerm } = userSlice.actions;



