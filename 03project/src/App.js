import { useCallback, useState, useEffect, useRef } from 'react'
import './App.css';

function App() {

  const [length, setlength] = useState(5);
  const [number, setnumber] = useState(false);
  const [chars, setchars] = useState(false);
  const [password, setpassword] = useState("");

  const passwordref = useRef(null)

  const copytoclipboard = useCallback(() => { window.navigator.clipboard.writeText(password) }, [password])

  const passwordgenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (number) str += "0123456789"
    if (chars) str += "!@#$%&*-+_="

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setpassword(pass)

  }, [length, number, chars, setpassword])

  useEffect(() => { passwordgenerator() }, [length, number, chars, passwordgenerator])
  return (
    <div className='App'>
      <h1>Password Generator</h1>
      <input className='input' type='text' value={password} placeholder='password' readOnly ref={passwordref} />
      <button className='btn' onClick={copytoclipboard}>copy</button>
      <div className='parameters'>
        <input className='range' type='range' min={5} max={20} value={length} onChange={(e) => { setlength(e.target.value) }} />
        <label>Length : {length}</label>
        <input type='checkbox' defaultChecked={number} onChange={() => { setnumber(prev => !prev) }} />
        <label>Numbers {number} </label>
        <input type='checkbox' defaultChecked={chars} onChange={() => { setchars(prev => !prev) }} />
        <label>Characters {chars} </label>
      </div>

    </div>
  );
}

export default App;
