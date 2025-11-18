import React from 'react'

const App = () => {
  const submithandler=(e) =>{
    e.preventDefault()
    console.log('alok  form submitted')
  }
  return (
    <div className='h-screen lg:flex bg-black text-white'>
       <h1 className='text-3xl font-bold'>Add Notes</h1>
      <form onSubmit={(e)=>{
        submithandler(e)
      }} 
       className='flex gap-4 lg:w-1/2 p-10 flex-col items-startjustify-between items-start  p-10'>
        <div className='flex gap-4 w-1/2 items-start flex-col'>
         <input
         type='text' 
         placeholder='Enter notes headings' 
         className='px-5 w-full py-2 border-2 outline-none rounded'
         />
        <textarea 
        type='text'
        className='px-5 w-full h-32  py-2 flex items-start flex-row border-2 outline-none rounded'
        placeholder='Write details'
          />
      <button className='bg-white w-full outline-none text-black px-5 py-2 rounded'>Add note</button>
       </div>     
      </form>
      <div className='lg:w-1/2  border-l-2  p-10'>
      <h1 className='text-3xl font-bold'>Your Notes</h1>
      <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>
        <div className='h-52 w-40 rounded-2xl bg-white'></div>


      </div>
     </div>

    </div>
  )
}

export default App