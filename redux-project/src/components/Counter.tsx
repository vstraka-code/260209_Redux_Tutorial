import { useSelector, useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../state/store";
import { decrement, increment, incrementByAmount, decrementByAmount, incrementAsync} from "../state/counter/counterSlice";

const Counter = () => {

    const count = useSelector((state: RootState) => state.counter.value);
    const dispatch = useDispatch<AppDispatch>();

    return (
    <div>
        <h2>{count}</h2>
        <div>
            <button onClick={() => dispatch(increment())}>Increment</button>
            <button onClick={() => dispatch(decrement())}>Decrement</button>
            <button onClick={() => dispatch(incrementByAmount(10))}>Increment By 10</button>
            <button onClick={() => dispatch(decrementByAmount(5))}>Decrement By 5</button>
            <button onClick={() => dispatch(incrementAsync(10))}>Increment By 10 Async</button>
        </div>
    </div>);
};

export default Counter