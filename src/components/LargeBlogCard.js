import React from 'react'
import "../styles/largeblogcard.scss"
const LargeBlogCard = (props) => {
    return (
        <div className='largeblogcard-container'>
            <div className="largecard-img" style={{background : `url(${props.url})`}}></div>
            <div className="category-box">
            <p className='category'>{props.cat}</p>
            <p className='published'>pulished on <span>{props.date}</span></p>
            </div>
            <div className="content-box">
                <h4>
                    {props.title}
                </h4>
            </div>
        </div>
    )
}

export default LargeBlogCard