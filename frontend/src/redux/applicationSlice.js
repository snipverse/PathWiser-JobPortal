import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
    name:'application',
    initialState:{
        applicants:null,
        applicantsLoading:false,
    },
    reducers:{
        setAllApplicants:(state,action) => {
            state.applicants = action.payload;
        },
        setApplicantsLoading:(state,action) => {
            state.applicantsLoading = action.payload;
        }
    }
});
export const {setAllApplicants, setApplicantsLoading} = applicationSlice.actions;
export default applicationSlice.reducer;