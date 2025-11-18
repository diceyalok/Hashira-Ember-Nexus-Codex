import React, { useState } from 'react'

const App = () => {
 
   const [num, setnum] = useState(0)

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
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 md:p-12 border border-white/20 max-w-md w-full">
        <div className="text-center space-y-8">
          <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-lg transition-all duration-300 transform hover:scale-105">
            {num}
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={addnumber}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 active:scale-95"
            >
              Add
            </button>
            
            <button
              onClick={minusnumber}
              className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 active:scale-95"
            >
              Minus
            </button>
            
            <button
              onClick={mulby5}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 active:scale-95"
            >
              Multiply
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App