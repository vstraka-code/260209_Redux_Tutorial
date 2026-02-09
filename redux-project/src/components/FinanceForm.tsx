import { /* useSelector ,*/ useDispatch } from "react-redux";
import type { AppDispatch /*, RootState */ } from "../state/store";
import { formUpdate } from "../state/counter/financeFormSlice";
import { useState } from "react";

const FinanceForm = () => {

    const today = new Date().toISOString().split('T')[0];

    //const formData = useSelector((state: RootState) => state.formData);
    const dispatch = useDispatch<AppDispatch>();

    const [localForm, setLocalForm] = useState<Expense>({ description: "", amount: 0, date: today, note:"", removed: false });

    const handleChange = (e : React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setLocalForm({
            ...localForm,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(formUpdate(localForm));
        setLocalForm({ description: "", amount: 0, date: today, note:"", removed: false });
    }

    return (
    <div className="formBox">
        <div>
            <form>
                <input type="description" name="description" placeholder="Description" value={localForm.description} onChange={handleChange} required></input>
                <input type="number" name="amount" placeholder="Amount" value={localForm.amount} onChange={handleChange} required></input>
                <input type="date" name="date" placeholder="Date" value={localForm.date} onChange={handleChange} required></input>
                <textarea name="note" placeholder="Note (optional)" value={localForm.note} onChange={handleChange}></textarea>
            </form>
            <button onClick={handleSubmit}>Add Expense</button>
        </div>
    </div>);
};

export default FinanceForm