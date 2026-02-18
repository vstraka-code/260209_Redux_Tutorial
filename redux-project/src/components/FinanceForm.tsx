/* import type { AppDispatch , RootState } from "../state/store"; */
/* import { formUpdate } from "../state/counter/financeFormSlice"; */
import { createExpend } from "../state/finance/financeExpenseListSlice";
import { useState } from "react";
import ExpenseList from "./ExpensesList";
import { useAppDispatch, useAppSelector } from "../state/hooks";
import { fetchExpends, fetchExpendsById } from "../state/finance/financeExpenseListSlice";
import { canEditDeleteAdd, canFetch } from "../constants/permissions";

const FinanceForm = () => {

    const today = new Date().toISOString().split('T')[0];

    const state = useAppSelector((state) => state.expensesData);
    const { user } = useAppSelector((state) => state.authData);
    const dispatch = useAppDispatch();
    //const apiList = useAppSelector((state) => state.expensesData);

    const [localForm, setLocalForm] = useState<Expense>({ id: "", description: "", amount: 0, date: today, note:"", category: "Other" });
    const [localId, setLocalId] = useState<string>("0");

    const handleIdChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        setLocalId(e.target.value);
    }

    const handleChange = (e : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setLocalForm({
            ...localForm,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        //localForm.id = crypto.randomUUID();

        const newExpense = {
            ...localForm,
            id: crypto.randomUUID(),
            amount: Number(localForm.amount) 
        };

        //dispatch(formUpdate(localForm));
        dispatch(createExpend(newExpense));
        setLocalForm({ id: "", description: "", amount: 0, date: today, note:"", category: "Other" });
    }

    return (
    <div className="formBox">
        <div>
            <form>
                <input type="description" name="description" placeholder="Description" value={localForm.description} onChange={handleChange} required></input>
                <input type="number" name="amount" placeholder="Amount" value={localForm.amount} onChange={handleChange} required></input>
                <input type="date" name="date" placeholder="Date" value={localForm.date} onChange={handleChange} required></input>

                <select name="category" required value={localForm.category} onChange={handleChange}>
                    <option value="Food">Food</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Housing">Housing</option>
                    <option value="Health">Health</option>
                    <option value="Other">Other</option>
                </select>

                <textarea name="note" placeholder="Note (optional)" value={localForm.note} onChange={handleChange}></textarea>

                {canEditDeleteAdd(user?.role) && <button type="submit" onClick={handleSubmit}>Add Expense</button>}

                {
                    state.isErrorCreate && (
                        <p className="error">{state.error}</p>
                )}

            </form>
        </div>

        {canEditDeleteAdd(user?.role) && <div>
            <ExpenseList expenses={state.data} />
        </div> }

        <div>
            <h2>API Calls Fetch and Fetch By ID</h2>

            {canFetch(user?.role) && <button onClick={(e) => {
                e.preventDefault();
                dispatch(fetchExpends())}
            }>Fetch All</button> }
            {
                state.isLoading ? (
                    <p>Loading...</p>
                ) : (
                    state.apiData.map((e) => (<li>Name: {e.description} <br /> ID: {e.id}</li>))
                )
            }

            <form>
                <input type="string" min="1" max="40" name="fetchId" placeholder="ID" value={localId} onChange={handleIdChange} required></input>
                {canFetch(user?.role) && <button onClick={(e) => {
                    e.preventDefault();
                    dispatch(fetchExpendsById(localId))}
                }>Fetch By Id</button> }
            </form>
            {
                state.isLoadingSingle ? (
                    <p>Loading...</p>
                ) : (
                    state.isFound ? (
                        <p>{state.singleData?.description} <br /> ID: {state.singleData?.id}</p>
                    ) : (
                        <p>Nothing Found</p>
                    )
                )
            }
        </div>
    </div>);
};

export default FinanceForm