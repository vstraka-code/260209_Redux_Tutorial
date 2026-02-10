import './Finance.css'
import FinanceForm from './components/FinanceForm';
import Statistic from './components/Statistic';

const FinanceApp = () => {  
    return (
    <div className="financeBox">
      <div className='title'>
        <nav>
            <a href="index.html">Switch</a>
        </nav>
        <h2>Finance Tracker</h2>
      </div>
      <Statistic/>
      <FinanceForm/>
    </div>
    );
};

export default FinanceApp
