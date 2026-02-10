/* import type { AppDispatch , RootState } from "../state/store"; */
/* import { formUpdate } from "../state/counter/financeFormSlice"; */
import { addExpense } from "../state/finance/financeExpenseListSlice";
import { useState } from "react";
import ExpenseList from "./ExpensesList";
import { useAppDispatch, useAppSelector } from "../state/hooks";

const FinanceForm = () => {

    const today = new Date().toISOString().split('T')[0];

    const expenseList = useAppSelector((state) => state.expensesData.data);
    const dispatch = useAppDispatch();

    const [localForm, setLocalForm] = useState<Expense>({ id: "", description: "", amount: 0, date: today, note:"", category: "Other" });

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
        dispatch(addExpense(newExpense));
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

                <button type="submit" onClick={handleSubmit}>Add Expense</button>
            </form>
        </div>

        <div>
            <ExpenseList expenses={expenseList} />
        </div>
    </div>);
};

export default FinanceForm