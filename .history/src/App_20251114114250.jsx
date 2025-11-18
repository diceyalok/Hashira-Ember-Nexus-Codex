import React from 'react'

const App = () => {
  function inputchanging(){
    console.log()
  }
  return (
    <div><input onChange={inputchanging}type='text'placeholder='entername'></input></div>
  )
}

export default App