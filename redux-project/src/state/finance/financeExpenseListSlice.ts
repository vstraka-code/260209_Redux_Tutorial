import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

interface FinanceExpenseListState {
    data: Expense[],
    apiData: Expense[],
    singleData: Expense | null,
    isLoading: boolean,
    isLoadingSingle: boolean,
    isLoadingCreate: boolean,
    isErrorCreate: boolean,
    isLoadingDelete: boolean,
    isErrorDelete: boolean,
    isLoadingUpdate: boolean,
    isErrorUpdate: boolean,
	isError: boolean,
    isFound: boolean,
    error: string | null,
}

const initialState: FinanceExpenseListState = {
    data: [],
    apiData: [],
    singleData: null,
    isLoading: false,
    isLoadingSingle: false,
    isLoadingCreate: false,
    isErrorCreate: false,
    isLoadingDelete: false,
    isErrorDelete: false,
    isLoadingUpdate: false,
    isErrorUpdate: false,
	isError: false,
    isFound: false,
    error: null,
};

let mockDB: Expense[] = [
    { id: '1', description: 'Initial Data', amount: 10, date: "1970-01-01", note: 'Mock Data', category: "Other" }
];

const fetchExpends = createAsyncThunk('expends/fetch', async () => {
    try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return [...mockDB];
        /* const response = await fetch("link");
        return response.json(); */
        /* could check if response is ok or not - and then throw error */
    } catch(error) {
        throw new Error('Error during Fetching...');
    }
})

const fetchExpendsById = createAsyncThunk('expends/fetchById', async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // if id not found - not found gets shown in the FE handled through boolean

    const expenseItem = mockDB.find(expense => expense.id === id);

    return expenseItem ?? null;
})

const createExpend = createAsyncThunk('expends/create', async (expense: Expense, { rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {

        if(expense.description === "Error") {
            return rejectWithValue('Failed to create Expense. Description not allowed: ' + expense.description);
        } else {
            mockDB.push(expense);
            return expense;
        }
    } catch(error) {
        if (error instanceof Error) {
            return rejectWithValue(error.message);
        }
        return rejectWithValue("Error occurred");
    }
})

const updateExpend = createAsyncThunk('expends/update', async (expense: Expense) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    let objIndex = mockDB.findIndex(item => item.id === expense.id);
    
    if (objIndex !== -1) {
        //mockDB[objIndex].description = expense.description;
        mockDB[objIndex] = { ...mockDB[objIndex], description: expense.description };
    }

    return expense;
})

const deleteExpend = createAsyncThunk('expends/delete', async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    mockDB = mockDB.filter(expense => expense.id !== id);

    return id;
})

const financeExpenseListSlice = createSlice({
    name: "financeFormData",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // GET
        builder.addCase(fetchExpends.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(fetchExpends.fulfilled,(state, action) => {
            state.isLoading = false;
            state.apiData = action.payload;
        });
        builder.addCase(fetchExpends.rejected,(state, action) => {
            console.log('Error', action.payload);
            state.isError = true;
        });

        // GET BY ID
        builder.addCase(fetchExpendsById.pending, (state) => {
            state.isLoadingSingle = true;
            state.isError = false;
            state.isFound = false;
        });
        builder.addCase(fetchExpendsById.fulfilled,(state, action) => {
            state.isLoadingSingle = false;
            if (action.payload != null) {
                state.isFound = true;
            }
            state.singleData = action.payload;
        });
        builder.addCase(fetchExpendsById.rejected,(state, action) => {
            console.log('Error', action.payload);
            state.isError = true;
        });
        
        // CREATE
        builder.addCase(createExpend.pending, (state) => {
            state.isLoadingCreate = true;
            state.isErrorCreate = false;
        });
        builder.addCase(createExpend.fulfilled,(state, action) => {
            state.isLoadingCreate = false;
            state.data.push(action.payload)
        });
        builder.addCase(createExpend.rejected,(state, action) => {
            console.log('Error', action.payload);
            state.isErrorCreate = true;
            state.error = (action.payload as string) || "Error occured";
        });

        // DELETE
        builder.addCase(deleteExpend.pending, (state) => {
            state.isLoadingDelete = true;
            state.isErrorDelete = false;
        });
        builder.addCase(deleteExpend.fulfilled,(state, action) => {
            state.isLoadingDelete = false;
            state.data = state.data.filter(expense => expense.id !== action.payload);
        });
        builder.addCase(deleteExpend.rejected,(state, action) => {
            console.log('Error', action.payload);
            state.isErrorDelete = true;
        });

        
        // UPDATE
        builder.addCase(updateExpend.pending, (state) => {
            state.isLoadingUpdate = true;
            state.isErrorUpdate = false;
        });
        builder.addCase(updateExpend.fulfilled,(state, action) => {
            state.isLoadingUpdate = false;
            let objIndex = state.data.findIndex(item => item.id === action.payload.id);

            if (objIndex !== -1) {
                state.data[objIndex].description = action.payload.description;
                state.apiData[objIndex].description = action.payload.description;
                
                if (state.singleData?.id === action.payload.id) {
                    state.singleData = action.payload;
                }
            }
            
        });
        builder.addCase(updateExpend.rejected,(state, action) => {
            console.log('Error', action.payload);
            state.isErrorUpdate = true;
        });
    },
});

export { fetchExpends, fetchExpendsById, createExpend, deleteExpend, updateExpend};
export default financeExpenseListSlice.reducer;