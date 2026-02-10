import '../Finance.css'
import ExpenseSingle from './ExpenseSingle.tsx'

interface ExpenseListProps {
    expenses: Expense[];
}

const ExpenseList : React.FC<ExpenseListProps> = (props) => (
    <div className="list">
        {props.expenses.map(expense => <ExpenseSingle key={expense.id} {...expense}/>)}
    </div>
);

export default ExpenseList