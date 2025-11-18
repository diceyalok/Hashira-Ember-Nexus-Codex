import React from 'react'

const Card = (props) => {
  return (
    <div className='card'>
      <div className='top'>
        <img src={props.image} alt='profile' />
        <button>Follow</button>
      </div>
      <div className='center'>
        <h3>{props.name}</h3>
        <span>{props.username}</span>
      </div>
      <div className='bottom'>
        <button>Message</button>
      </div>
    </div>
  )
}
export default Card