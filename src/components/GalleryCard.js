import React from 'react'
import "../styles/gallerycard.scss"
const GalleryCard = (props) => {
  return (
    <div className='gallery-card' style={{background:`url(${props.url})`}}>
      
    </div>
  )
}

export default GalleryCard