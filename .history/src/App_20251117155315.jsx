import React, { useState } from 'react'

const App = () => {
 
  const [title,setTitle] = useState('')
  const [details, setDetails] = useState('')
 const [task, setTask] = useState([])

  const submithandler = (e) => {
    e.preventDefault()
   
    const copyTask= [...task];
    copyTask.push({title,details})
    setTask(copyTask)


     setTitle ('')
   setDetails('')
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black text-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-6xl rounded-3xl bg-slate-900/60 border border-slate-800 shadow-2xl backdrop-blur-lg overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-slate-800 bg-slate-900/70">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Notes Studio
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Capture your thoughts, ideas, and todos in one clean space.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400/80" />
            Auto-save enabled
          </div>
        </div>

        <div className="lg:flex divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {/* Form section */}
          <form
            onSubmit={submithandler}
            className="flex flex-col gap-4 lg:w-1/2 p-6 md:p-8"
          >
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
              Add a new note
            </h2>
            <p className="text-sm text-slate-400 mb-2">
              Give your note a clear title and add as much detail as you like.
            </p>

            <div className="space-y-2 w-full">
              <label className="text-sm font-medium text-slate-200">
                Title
              </label>
              <input
                type="text"
                placeholder="Project ideas, meeting notes, shopping list..."
                className="px-4 py-2.5 w-full rounded-xl bg-slate-900/80 border border-slate-700/80 text-slate-50 text-sm placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-500 transition-all"
                value={title}
                onChange={(e)=>{
                 setTitle(e.target.value)
                }

                }
              />
            </div>

            <div className="space-y-2 w-full">
              <label className="text-sm font-medium text-slate-200">
                Details
              </label>
              <textarea
                className="px-4 py-2.5 w-full h-32 rounded-xl bg-slate-900/80 border border-slate-700/80 text-slate-50 text-sm placeholder:text-slate-500 shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-500 transition-all"
                placeholder="Write down everything you want to remember..."
                value={details}
                onChange={(e)=>{
                  setDetails(e.target.value)
                }}
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <p className="text-xs text-slate-500">
                Tip: Use short titles so it&apos;s easy to scan your notes later.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-500 text-sm font-medium text-slate-900 shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-emerald-500 transition-all"
              >
                Add note
              </button>
            </div>
          </form>

          {/* Recent notes section */}
          <div className="lg:w-1/2 p-6 md:p-8 bg-slate-950/40">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
                  Recent notes
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Your latest notes appear here. Click a card to read or edit.
                </p>
              </div>
              <span className="hidden md:inline-flex px-3 py-1 rounded-full text-[11px] font-medium bg-slate-900/70 border border-slate-700 text-slate-300">
                8 notes
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-80 overflow-y-auto pr-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="group h-40 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/80 border border-slate-700/80 shadow-md shadow-black/40 p-3 flex flex-col justify-between cursor-pointer hover:-translate-y-1 hover:border-emerald-500/80 hover:shadow-emerald-500/30 transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-semibold text-slate-100 line-clamp-1">
                        Sample note #{i + 1}
                      </h3>
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 group-hover:bg-emerald-300" />
                    </div>
                    {task.map(function(){
                  return 'hero'
                })}
                    <p className="text-[11px] text-slate-400 line-clamp-3">
                      This is a placeholder note card. Once you start adding notes,
                      they will show up here with their titles and a short preview.
                     
                    </p>
                    
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                    <span>Just now</span>
                    <span className="uppercase tracking-wide">
                      Click to open
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App