import React, { useState } from 'react'

const App = () => {
 
   const [num, setnum] = useState(20)

   function addnumber() {
           setnum(num+1)
   }
   function minusnumber(){
        setnum(num-1)
  }
function mulby5(){
       setnum(num*5)
}


  return (
    <div className="app-container">
      <h1 className="app-number">{num}</h1>
      <div className="app-buttons">
        <button className="app-button app-button-add" onClick={addnumber}>add</button>
        <button className="app-button app-button-minus" onClick={minusnumber}>minus</button>
        <button className="app-button app-button-mul" onClick={mulby5}>multiply</button>
      </div>
    </div>
   
  )
}

export default App