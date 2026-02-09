import './App.css'
import Counter from "./components/Counter";
import Form from "./components/Form"

const App = () => {
  return (
    <div>
      <nav>
        <a href="finance.html">Switch</a>
      </nav>
      <h2>Redux Complete Tutorial</h2>
      <Counter/>
      <Form/>
    </div>
  );
};

export default App
