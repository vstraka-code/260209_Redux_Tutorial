import '../Finance.css'
import { useAppSelector } from "../state/hooks";

const Statistic = () => {
    const expenseList = useAppSelector((state) => state.expensesData.data);

    let totalAmount : number = 0;

    expenseList.forEach(getAmountFromAllExpenses);

    function getAmountFromAllExpenses(value: Expense) : number {
        totalAmount += value.amount;
        return totalAmount;
    }

    return (
    <div className="statisticBox">
      <p><b>Expenses:</b> {expenseList.length}<br /> <b>Total:</b> {totalAmount}€</p>
    </div>
    );
};

export default Statistic
