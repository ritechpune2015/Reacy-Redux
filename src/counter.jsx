import { useSelector, useDispatch } from "react-redux";
import { incremented, decremented } from "./counterSlice";
export function CounterComponent() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <>
      <h2> couter :{count}</h2>
      <input type="button" value="+" onClick={() => dispatch(incremented())} />
      <input type="button" value="-" onClick={() => dispatch(decremented())} />
    </>
  );
}
