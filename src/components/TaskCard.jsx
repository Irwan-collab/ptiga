import React from 'react'
import Tag from './Tag'
import deleteIcon from '../assets/delete.png'
import "./TaskCard.css"

const TaskCard = () => {
  return (
    <div>
      <article className='task_card'>
        <p className='task_text'> This is a sample text </p>
        <div className='task_card_bottom_line'></div>
        <div className='task_card_tags'>
            <Tag tagName ="HTML" />
            <Tag tagName ="CSS" />
   
        </div>
        <div className='task_delete'>
            <img src={deleteIcon} className='delete_icon' alt="" />
        </div>
      </article>
    </div>
  )
}

export default TaskCard
