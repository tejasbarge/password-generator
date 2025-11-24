import { useState,useCallback,useEffect,useRef} from 'react'

function App() {
  const [length,setLength]=useState(8);
  const [isChar,setIsChar]=useState(false);
  const [isNumber,setIsNumber]=useState(false);;
  const [password,setPassword]=useState("");

  const passwordRef=useRef(null);

  let passwordgenrator=useCallback(()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqurstuvwxyz";
    if(isChar) str+="!@#$%^&*(){}[]"
    
    if(isNumber){
      str+="0123456789"
    }
    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*str.length+1);
      pass+=str.charAt(char);
    }
    setPassword(pass);
  },
    [length,isChar,isNumber,setPassword]);

    let copyPassword=useCallback(()=>{
      passwordRef.current?.select()
      window.navigator.clipboard.writeText(password)
    },[password])



    useEffect(()=>{
      passwordgenrator()
    },
    [length,isChar,isNumber,passwordgenrator])

  return (
    <>
     <div className='bg-gray-600 w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 text-black mt-4'>
      <h1 className='text-white text-center mb-2'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4 '>
        <input 
        type="text"
        value={password}
        placeholder='Password'
        className='outline-none py-1 w-full bg-white '
        readOnly
        ref={passwordRef}
        />
        <button 
        onClick={copyPassword}
        className='bg-blue-700 pl-2 pr-2 px-3 py-0.3'>Copy</button>
      </div>
      <div className='flex text-sm gap-x-2 text-orange-500 '>
        <div className='flex items-center gap-x-2'>
          <input
          type='range'
          min={6}
          max={50}
          value={length}
          className='cursor-pointer'
          id='lrange'
          onChange={(e)=>{setLength(e.target.value)}}
          >
          </input>
          <label htmlFor="lrange">Length:{length}</label>
        </div>
        <div className='flex items-center gap-x-2 ml-2'>
          <input
          type="checkbox"
          defaultChecked={isNumber}
          id='numberInput'
          onChange={()=>{
            setIsNumber(prev=>!prev)
          }}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>

         <div className='flex items-center gap-x-2 ml-2'>
          <input
          type="checkbox"
          defaultChecked={isChar}
          id='charInput'
          onChange={()=>{
            setIsChar(prev=>!prev)
          }}
          />
          <label htmlFor="charInput">Characters</label>
        </div>

      </div>
     </div>
    </>
  )
}

export default App
