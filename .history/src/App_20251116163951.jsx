import React from 'react'

const App = () => {
  const submithandler=(e) =>{
    e.preventDefault()
    console.log('alok  form submitted')
  }
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white flex items-center justify-center p-4'>
      <div className='w-full max-w-2xl'>
        <div className='bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 md:p-10'>
          <div className='mb-8'>
            <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-2'>
              Create Note
            </h1>
            <p className='text-gray-300 text-sm md:text-base'>
              Capture your thoughts and ideas
            </p>
          </div>

          <form 
            onSubmit={(e)=>{
              submithandler(e)
            }} 
            className='space-y-6'
          >
            <div className='space-y-2'>
              <label className='block text-sm font-semibold text-gray-200'>
                Note Title
              </label>
              <input
                type='text' 
                placeholder='Enter note heading...' 
                className='w-full px-5 py-4 bg-white/5 border-2 border-white/10 rounded-xl 
                           text-white placeholder-gray-400 outline-none 
                           focus:border-purple-400 focus:bg-white/10 
                           transition-all duration-300 hover:border-white/20
                           backdrop-blur-sm'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-sm font-semibold text-gray-200'>
                Note Details
              </label>
              <textarea 
                placeholder='Write your note details here...'
                rows={6}
                className='w-full px-5 py-4 bg-white/5 border-2 border-white/10 rounded-xl 
                           text-white placeholder-gray-400 outline-none resize-none
                           focus:border-purple-400 focus:bg-white/10 
                           transition-all duration-300 hover:border-white/20
                           backdrop-blur-sm'
              />
            </div>

            <button 
              type='submit'
              className='w-full bg-gradient-to-r from-purple-500 to-pink-500 
                         text-white font-semibold px-6 py-4 rounded-xl 
                         shadow-lg hover:shadow-purple-500/50 
                         transform hover:scale-[1.02] active:scale-[0.98]
                         transition-all duration-200
                         hover:from-purple-600 hover:to-pink-600'
            >
              <span className='flex items-center justify-center gap-2'>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Add Note
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default App