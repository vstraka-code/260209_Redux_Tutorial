import '../Finance.css'
import React, { useState } from 'react'
import { removeExpense, editExpense } from "../state/finance/financeExpenseListSlice";
import { useAppDispatch } from "../state/hooks";

const ExpenseSingle: React.FC<Expense> = (expense) => {

    const [editMode, setEditMode] = useState<boolean>(false);
    const [localForm, setLocalForm] = useState<Expense>({ id: expense.id, 
        description: expense.description,
        amount: expense.amount,
        date: expense.date,
        note:expense.note,
        category: expense.category });

    const dispatch = useAppDispatch();

    const handleRemove = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(removeExpense(expense.id));
    }

    const handleEdit = (e: React.FormEvent) => {
        e.preventDefault();
        setEditMode(false);
        dispatch(editExpense(localForm));
    }

    const [year, month, day] = expense.date.split("-");
    
    const colors = {
        Food: 'MediumSeaGreen',
        Entertainment: 'LightPink',
        Housing: 'LightBlue',
        Health: 'IndianRed',
        Other: 'aliceblue',
    };

    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        setLocalForm({
            ...localForm,
            [e.target.name]: e.target.value
        });
    }

    return (
        <div className="expense" style={{backgroundColor: colors[expense.category]}}>
            <p className="amount">{expense.amount}€</p>
            <div className="info">
                {
                    editMode ? (
                        <input type="description" name="description" value={localForm.description} onChange={handleChange} className='description'/>
                    ) : (
                        <p className="description">{localForm.description} </p>
                    )
                }

                <p className="note">{expense.note || ''} {expense.category}</p>
            </div>
            <p className="name">{day}.{month}.{year}</p>
            <div className="expenseButtonBox">
                <button className="removeButton" onClick={handleRemove}>Delete</button>
                {
                        editMode ? (
                            <button className="removeButton" onClick={handleEdit}>Submit</button>
                        ) : (
                            <button className="editButton" onClick={() => setEditMode(true)}>Edit</button>
                        )
                }
            </div>
        </div>
    );
};

export default ExpenseSingle