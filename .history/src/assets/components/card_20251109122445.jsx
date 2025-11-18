import React from 'react'
import { Bookmark } from 'lucide-react'
const Card = () => {
  return (
    <div className='card'>
        <div className='top'>
            <img src={props.image} alt='profile' />
            <button>save<Bookmark size={10} /></button>
        </div>
        <div className='center'>
            <h3>{props.name} <span>{props.username}</span></h3>
            <h2>{props.title}</h2>
            <div className='tag'>
                <h4>{props.tag1}</h4>
                <h4>{props.tag2}</h4>
            </div>
        </div>
        
         </div>
  )
}

export default Card