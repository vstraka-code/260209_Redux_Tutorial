import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FormDataState {
    data: FormStructure;
}

const initialState: FormDataState = {
    data: {
        name: "",
        email: "",
        message: "",
    },
};

const formDataSlice = createSlice({
    name: "formData",
    initialState,
    reducers: {
        formUpdate: (state, action: PayloadAction<FormStructure>) => {
            state.data.name = action.payload.name;
            state.data.email = action.payload.email;
            state.data.message = action.payload.message;
        },
    },
});

export const { formUpdate } = formDataSlice.actions;
export default formDataSlice.reducer;