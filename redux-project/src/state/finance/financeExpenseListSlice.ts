import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface FinanceExpenseListState {
    data: Expense[],
}

const initialState: FinanceExpenseListState = {
    data: [],
};

const financeExpenseListSlice = createSlice({
    name: "financeFormData",
    initialState,
    reducers: {
        addExpense: (state : FinanceExpenseListState, action: PayloadAction<Expense>) => {
            state.data.push(action.payload)
        },
        removeExpense: (state : FinanceExpenseListState, action: PayloadAction<string>) => {

            state.data = state.data.filter(expense => expense.id !== action.payload);
 
            /* for better performance? */
            /*
            const index = state.data.findIndex(item => item.id === action.payload);
            if (index !== -1) {
                state.data.splice(index, 1);
            }
            */

            /* first draft but using delete is not recommended because it leaves undef. space */
            /* 
            function removeExpenseOfArray(value: Expense, index: number, array: Expense[]) {
                if (value.id.localeCompare(action.payload)) delete array[index]
            }
            state.data.forEach(removeExpenseOfArray);
            */
        },
        editExpense: (state : FinanceExpenseListState, action: PayloadAction<Expense>) => {
            let objIndex = state.data.findIndex(item => item.id.localeCompare(action.payload.id));

            if (objIndex !== -1) {
                state.data[objIndex].description = action.payload.description;
            }
        },
    },
});

export const { addExpense, removeExpense, editExpense } = financeExpenseListSlice.actions;
export default financeExpenseListSlice.reducer;