import { useState } from 'react';
import './App.css';


function App() {
  // let counter = 0
  let [counter, setcounter] = useState(0)
  let [msg, setmsg] = useState("")
  const addvalue = () => {
    /* counter += 1;
    if (counter > 10) {
      counter = 10;
      setmsg("Max count is 10")
    } */
    setcounter((prev) => {
      if (prev >= 10) {
        setmsg("Max count is 10");
        return 10;
      }
      return prev + 1;
    })
    //setcounter(counter)
    console.log(counter)
    //setcounter(counter + 1)
    //console.log(counter);

  }
  const removevalue = () => {
    /* counter -= 1
    if (counter < 0) {
      counter = 0;
      setmsg("Min count is 0")
    }
    setcounter(counter)
    console.log(counter)
    */
    setcounter((prev) => {
      if (prev <= 0) {
        setmsg("Min count is 0")
        return 0;
      }
      return prev - 1
    })
    console.log(counter);
  }
  return (
    <>
      <h1>Counter project</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={addvalue}>Increase value</button>
      <br />
      <button onClick={removevalue}>Decrease value</button>
      <p>value is {counter}</p>
      <p>{msg}</p>
    </>
  );
}

export default App;
