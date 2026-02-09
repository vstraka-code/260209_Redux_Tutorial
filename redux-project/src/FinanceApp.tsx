import './Finance.css'
import { useState } from 'react';
import FinanceForm from './components/FinanceForm';


const FinanceApp = () => {
    const [expensesCount, setExpensesCount] = useState<number>(0);
    const [total, setTotal] = useState<number>(0);
    
    return (
    <div className="financeBox">
      <div className='title'>
        <nav>
            <a href="index.html">Switch</a>
        </nav>
        <h2>Finance Tracker</h2>
      </div>
      <p>Expenses: {expensesCount} <br /> Total: {total}</p>
      <FinanceForm/>
    </div>
    );
};

export default FinanceApp
