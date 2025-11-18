import React, { useState } from 'react'

const App = () => {
 
   const [num, setnum] = useState(20)

   function addnumber(num) {
           console.log (setnum+1)
          
   }
   function minusnumber(num){
    console.log (setnum-1)
   }



  return (
    <div>
      <h1>{num}</h1>
      <button onClick={addnumber}>add</button>
      <button onClick={minusnumber}>minus</button>
    </div>
   
  )
}

export default App