import React from 'react'

const ProfileCard = (props) => {
  return (
    <div className='card'>
      <div className='card-image'>
        <figure className='image is-1by1'>
            <img src={props.image} />
        </figure>
      </div>
      <div className='card-content'>
        <div className='media'>
        <div className='media-content'>
           <h2 className='title is-4'>{props.name}</h2>
           <p className='subtitle is-6'>{props.Con}</p>
        </div>
        </div>
        </div>
      </div>
  )
}

export default ProfileCard