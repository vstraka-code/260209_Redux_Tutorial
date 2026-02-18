import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counter/counterSlice";
import formDataReducer from "./form/formDataSlice";
/*import financeDataReducer from "./counter/financeFormSlice" */
import expensesDataReducer from "./finance/financeExpenseListSlice";
import authDataReducer from "./authentification/authentificationSlice"

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        formData: formDataReducer,
        ///financeFormData: financeDataReducer,
        expensesData: expensesDataReducer,
        authData: authDataReducer,
    }
});

/* store.getState = entire current state tree of your app
typeof store.getState = extracts function signature (Look at specific function + tell me what its input/output types are)
ReturnType<...> = Utility Type built into TS; takes function type + extracts only type of its return value

RootState = Live Map

- auto-complete globally "state." + safty no misspelling
*/
export type RootState = ReturnType<typeof store.getState>;

/*
"Instruction Manual" for your actions
send messages to the Redux store to change state

Look at my specific store and see every type of action I've enabled
including async ones—and make a Type that allows all of them
*/
export type AppDispatch = typeof store.dispatch;