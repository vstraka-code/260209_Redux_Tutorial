import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FinanceExpenseListState {
    data: Expense[];
}

const initialState: FinanceExpenseListState = {
    data: [],
};

const financeExpenseListSlice = createSlice({
    name: "financeFormData",
    initialState,
    reducers: {
        addExpense: (state, action: PayloadAction<Expense>) => {
            state.data.push(action.payload)
        },
        removeExpense: (state, action: PayloadAction<Expense>) => {
            state.data.Expense[...] = action.payload.removed = true
        },
    },
});

export const { formUpdate } = financeExpenseListSlice.actions;
export default financeExpenseListSlice.reducer;