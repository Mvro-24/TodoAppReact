import { useState } from "react";
import './Counter.css'


export default function Counter() {
  const [Number,SetNumber] = useState(0)
  let HandlerAddition = ()=>{
    SetNumber(prev => prev + 1)
  }
  let HandlerDelete = () => {

    Number > 0 ? SetNumber(prev => prev -1) : 0
  };
  return (
      <section className="HeadOfCounter">
        <h1>Counter = <span>{Number}</span></h1>
        <button onClick={HandlerAddition}>ADD</button>
        <button onClick={HandlerDelete}>Delete</button>
      </section>
  )
}
