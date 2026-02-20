const { createSlice } = require("@reduxjs/toolkit");

const randomslice=createSlice({
    name:'random',
    initialState:{
        valueofrandom:0,
    },
    reducers:{
        setrandom:(state,action)=>{
            state.valueofrandom=action.payload;
        }
    }
})

export const {setrandom}= randomslice.actions
export default randomslice.reducer