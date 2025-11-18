import React from 'react'

const App = () => {
  return (
    <div>
      <form className='flex p-10 justify-between'>
        <input
         type='text' 
         placeholder='Enter notes headings' 
         className='p-5 border-2 rounded-2xl'
         />
        <input
         placeholder='Write details'
          name='' id=''
         />
      </form>
    </div>
  )
}

export default App