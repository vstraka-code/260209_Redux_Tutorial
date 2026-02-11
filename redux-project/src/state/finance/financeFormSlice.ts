import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// NOT IN USE!

interface FinanceFormDataState {
    data: Expense;
}

const initialState: FinanceFormDataState = {
    data: {
        id: "",
        description: "",
        amount: 0,
        date: "",
        note: "",
        category: "Other",
    },
};

const financeformDataSlice = createSlice({
    name: "financeFormData",
    initialState,
    reducers: {
        formUpdate: (state, action: PayloadAction<Expense>) => {
            state.data.id = crypto. randomUUID();
            state.data.description = action.payload.description;
            state.data.amount += action.payload.amount;
            state.data.date = action.payload.date;
            state.data.note = action.payload.note;
        },
    },
});

export const { formUpdate } = financeformDataSlice.actions;
export default financeformDataSlice.reducer;