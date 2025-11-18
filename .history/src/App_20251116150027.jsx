import React from 'react'

const App = () => {
  return (
    <div>
      <form className='flex p-10 justify-between'>
        <input
         type='text' 
         placeholder='Enter notes headings' 
         className='px-5 py border-2 rounded'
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