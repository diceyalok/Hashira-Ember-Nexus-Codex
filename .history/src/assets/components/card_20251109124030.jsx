import React from 'react'
import { Bookmark } from 'lucide-react'
const Card = (props) => {
  return (
    <div className='card'>
        <div>
        <div className='top'>
            <img src={props.image} alt='profile' />
            <button>Save<Bookmark size={10} /></button>
        </div>
        <div className='center'>
            <h3>{props.company}<span>{props.datePosted}</span></h3>
            <h3>{props.jobTitle}</h3>
            <div className='tags'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
            </div>
        </div>
        <div className='bottom'>
           <div>
            <h3>{props.pay}</h3>
            <p>Mumbai, India</p>
           </div>
           <div>
            <button>Apply Now</button>
           </div>
        </div>
        
         </div>
         </div>
  )
}

export default Card