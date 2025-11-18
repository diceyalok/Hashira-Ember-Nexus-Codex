import React from 'react'
import { Bookmark } from 'lucide-react'
const Card = (props) => {
  return (
    <div className='card'>
        <div className='top'>
            <img src={props.image} alt='profile' />
            <button>Save<Bookmark size={10} /></button>
        </div>
        <div className='center'>
            <h3>{props.company}<span>{props.datePosted}</span></h3>
            <h3>{props.jobTitle}</h3>
            <div className='tags'>
            <h4><props className="tag"></props></h4>
            <h4>Remote</h4>
            </div>
        </div>
        <div className='bottom'>
           <div>
            <h2>pay</h2>
            <h2>$100,000 - $120,000</h2>
           </div>
           <div>
            <button>Apply Now</button>
           </div>
        </div>
        
         </div>
  )
}

export default Card