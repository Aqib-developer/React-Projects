import { useCallback, useEffect, useState, useRef} from 'react'
function App() {
  
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [characterAllowed, setCharacterAllowed] = useState(false)
  
  //useReff

  const passwordRef = useRef()
  
  const copyClipboard = () =>{
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 999)
    navigator.clipcoard.writeText(password)
  }


  const passwordGenerator = useCallback(() => {
      let pass= ""
      let str= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
      if(characterAllowed) str += "!@#$%^&*()_+?><:{}[]"
      if(number) str+= "0123456789"

      for(let i=1; i<=length; i++){
        let char= Math.floor(Math.random() * str.length + 1)
        pass += str.charAt(char)
      }
       setPassword(pass)
    } , [length, number, characterAllowed, setPassword])

  useEffect(() => {
    passwordGenerator()
  }, [length, number, characterAllowed, setPassword])

  return (
    <>
   <div className ="w-full max-w-md mx-auto px-3 my-11 text-orange-500 rounded-lg bg-gray-700 shadow-md  ">
    <h1 className='text-center text-white my-3'>Password Generator</h1>

    <div className='flex shadow-sm mb-4 rounded-lg overflow-hidden'>
      <input type="text" 
      className='outline-none px-1 py-3 w-full '
      value={password}
      placeholder='Password'
      readOnly
      ref = {passwordRef}
    
      />
      <button onClick={copyClipboard} className='hover:bg-blue-400 outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 '>Copy</button>
    </div>

    <div className='flex gap-x-2 text-sm '>
      <div className='flex items-center gap-x-1 '>
        <input type="range" 
        value={length}
        min={6}
        max={100}
        className='cursor-pointer'
        onChange={(e) => setLength(e.target.value)} />
        <label>length:{length}</label>
      </div>

       <div className='flex items-center gap-x-1 '>
        <input type="checkbox" 
        value={number}
        id='numberinput'
        onChange={(e) => setNumber((prev) => !prev)} />
        <label htmlFor='numbernput'>Number</label>
      </div>

      <div className='flex items-center gap-x-1 '>
        <input type="checkbox" 
        value={characterAllowed}
        id='charinput'
        onChange={(e) => setCharacterAllowed((prev) => !prev)} />
        <label htmlFor='charnput'>Character</label>
      </div>

    </div>

   </div>
    </>
  )
}

export default App
