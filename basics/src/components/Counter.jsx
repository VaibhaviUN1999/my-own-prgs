import {useState} from "react"
function Counter(){
    const [count,setCount]=useState(0)
    const handleClick=()=>{
        setCount(()=>count+1)
    }
   return(
    <>
    <h1>Counter:{count}</h1>
    <button class="bg-green-300 hover:bg-red-400 px-2 py-3 p-2"onClick={handleClick}>Increement</button>
    </>
   )
}
export default Counter;