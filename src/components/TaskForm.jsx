import React, { useState } from 'react';

import "../App.css";
import "./TaskForm.css";
import Tag from './Tag';

const TaskForm = () => {
    // 1. Menggunakan satu state objek untuk menampung semua data input
    const [taskData, setTaskData] = useState({
        task: "",
        status: "todo",
        tags : [],
    });

const checkTag = (tag) => {
    return taskData.tags.some(item => item === tag)
};

const selectTag = (tag) => {
    if(taskData.tags.some (item => item === tag)){
        const filterTags = taskData.tags.filter( item => item !== tag)
        setTaskData(prev => {
            return {...prev, tags: filterTags}
        })
    } else {
        setTaskData((prev) => {
            return {...prev, tags: [...prev.tags, tag] }
        })
    }
}

console.log(taskData.tags);

    // 2. Fungsi handle untuk memperbarui state secara dinamis berdasarkan atribut 'name'
    const handleChange = (e) => {
        const {name,value} = e.target
        // const name =  e.target.name;
        // const value = e.target.value;

        setTaskData((prev) => {
            return{ ...prev, [name]: value };

    });
    

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(taskData)
    }

         console.log(taskData)


        // console.log(name,value);

        // const { name, value } = e.target;
        
        // setTaskData((prev) => {
        //     return { ...prev, [name]: value };
        // });
    };

    // 3. Fungsi untuk menangani saat form di-submit
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Data yang dikirim:", taskData);
        // Di sini kamu bisa tambahkan logika untuk menyimpan task ke list utama
    };

    // Log untuk melihat perubahan state secara real-time
    console.log(taskData);

    return (
        <header className='app_header'>
            {/* Menambahkan onSubmit di form */}
            <form onSubmit={handleSubmit}>
                <input 
                    type='text' 
                    name='task' // Ditambahkan name agar sesuai dengan key di state
                    value={taskData.task} // Controlled component
                    className='task_input'
                    placeholder='Enter your task' 
                    onChange={handleChange}
                />
                
                <div className='task_form_bottom_line'>
                    <div>
                        {/* <Tag tagName='HTML' selectTag={selectTag} selected={checkTag("HTML")} />
                        <Tag tagName='CSS' selectTag={selectTag} selected={checkTag("CSS")}/>
                        <Tag tagName='JAVASCRIPT' selectTag={selectTag} selected={checkTag("JAVASCRIPT")}/>
                        <Tag tagName='REACT' selectTag={selectTag} selected={checkTag("REACT")}/> */}

                        <Tag tagName='HTML' selectTag={selectTag} selected={checkTag("HTML")} />
                        <Tag tagName='CSS' selectTag={selectTag} />
                        <Tag tagName='JAVASCRIPT' selectTag={selectTag} />
                        <Tag tagName='REACT' selectTag={selectTag} />


                    </div>

                    <div>
                        {/* Mengubah onChange menggunakan handleChange yang sama */}
                        <select 
                            name='status' // Ditambahkan name agar sesuai dengan key di state
                            value={taskData.status} 
                            className='task_status' 
                            onChange={handleChange}
                        >
                            <option value="todo"> To Do </option>
                            <option value="doing"> Doing </option>
                            <option value="done"> Done </option>
                        </select>
                        <button type='submit' className='task_submit'> + Add Task</button>
                    </div>
                </div>
            </form>
        </header>
    );
};

export default TaskForm;