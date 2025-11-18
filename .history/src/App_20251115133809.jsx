import React, { useState } from 'react'

const App = () => {
 
   const [num, setnum] = useState(20)



  return (
    <div>
      <h1>alok this side</h1>
      <button>{num}</button>
      <button>minus</button>
    </div>
   
  )
}

export default App