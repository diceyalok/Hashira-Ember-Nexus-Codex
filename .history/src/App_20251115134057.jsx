import React, { useState } from 'react'

const App = () => {
 
   const [num, setnum] = useState(20)

   function addnumber(params) {
            setnum+1
          
   }
   function minusnumber{
     setnum-1
   }



  return (
    <div>
      <h1>alok this side</h1>
      <button>add</button>
      <button>minus</button>
    </div>
   
  )
}

export default App