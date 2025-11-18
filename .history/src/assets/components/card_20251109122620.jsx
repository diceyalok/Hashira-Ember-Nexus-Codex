import React from 'react'
import { Bookmark } from 'lucide-react'
const Card = (props) => {
  return (
    <div className='card'>
        <div className='top'>
            <img src={props.image} alt='profile' />
            <button>save<Bookmark size={10} /></button>
        </div>
        <div className='center'>
            <h1>Airbnb</h1>
            <h2>Junior UI/UX Designer</h2>
            <H3>Contract</H3>
            <h4>Remote</h4>
        </div>
        
         </div>
  )
}

export default Card