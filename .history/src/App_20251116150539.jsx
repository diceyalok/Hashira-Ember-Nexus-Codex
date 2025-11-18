import React from 'react'

const App = () => {
  return (
    <div className='h-screen  bg-black text-white'>
      <form className='flex  flex-col  gap-4 p-10 '>
        <input
         type='text' 
         placeholder='Enter notes headings' 
         className='px-5 py-2 border-2 rounded'
         />
        <input 
        type='text'
        className=''
        placeholder='Write details'
          />
      <button className='bg-white text-black px5  px-2'>Add note</button>
      </form>
    </div>
  )
}

export default App