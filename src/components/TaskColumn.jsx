import React from 'react'
import Todo from "../assets/direct-hit.png"
import "./TaskColumn.css"
import TaskCard from './TaskCard'

const TaskColumn = ({title,icon}) => {
 
    console.log(Todo)
  return (
    
    <selection className='task_column'>
    <h2 className='task_column_heading'>
          <img className="task_column_icon" src={icon} alt="" /> 
          {title}
          </h2>
          <TaskCard />
   </selection>
  )
}

export default TaskColumn
