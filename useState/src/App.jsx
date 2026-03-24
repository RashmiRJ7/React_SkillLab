import React, { useState } from 'react'

// export default function App() {
//   const[count, setCount]=useState(0)
//   return (
//     <div className="App">
//       <h2>Button Clicked - {count} times</h2>
//       <button onClick={()=>{setCount((prev)=>prev+1); setCount((prev)=>prev+1)}}>Click here</button>

//     </div>
//   )
// }

// function App() {
//   const[state, setState]=useState({count:0, clicks:0})
//   return (
//     <div className="App">
//       <h2>Button Clicked - {state.count} times</h2>
//       <div>clicks-{state.clicks}</div>
//       <button onClick= {()=>{setState({...state, count: state.count+1, clicks: state.clicks+2})}}>Click</button>
//     </div>
//   )
// }


function App(){
  const [items,setItem] = useState([])
  return(
    <div className="App">
      <div>{items}</div>
      <button onClick={()=>{setItem([...items, `item${items.length+1}`])}}}>Additems</button>
    </div>
  )
}