import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'


const Task = () => {
    const [bug, setBug] = useState([])
    const [employee, setEmployee] = useState([])
    const navigate = useNavigate()
    const [task, setTask] = useState([])
    const [newtask, setNewtask] = useState({
        emp_id: '',
        bug_id: '',
        task_title: '',
        task_desc: '',
        task_start_date: '',
        task_end_date: '',
        task_status: ''
    })
    const fetchBugs = async () => {
        const res = await axios.get('http://localhost:4000/api/bugsheet/view')
        console.log("fetched bug", res.data)
        setBug(res.data)
    }
    const fetchEmployee = async () => {
        const res = await axios.get(`http://localhost:4000/api/employee/viewEmp`)
        console.log("fetched employee", res.data)
        setEmployee(res.data)
    }
    const fetchTask = async () => {
        const res = await axios.get('http://localhost:4000/api/task/view_task')
        console.log('fetched task', res.data)
        setTask(res.data)
    }
    useEffect(() => {
        fetchBugs();
        fetchEmployee();
        fetchTask();
    }, [])
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await axios.post('http://localhost:4000/api/task/add_task', newtask)
            alert('task added succefully')
            setNewtask({
                emp_id: '',
                bug_id: '',
                task_title: '',
                task_desc: '',
                task_start_date: '',
                task_end_date: '',
                task_status: ''
            })
            fetchTask();
        }
        catch (error) {
            console.error('cannot add data', error)
            alert("cannot add task details")
        }
    }
    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:4000/api/task/delete_task/${id}`)
        alert("task deleted succefully")
        fetchTask();
    }
    return (

        <div>


            <div className="page-header">
                <h2 className="page-title"> Bug schedule </h2>
            </div>
            <div className='row  no-gutter'>
                <div className="col-md-8 grid-margin stretch-card">

                    <div className="card">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4 className="card-title mb-0">View schedule</h4>

                            </div>
                            <p className="card-description">schedule details
                            </p>
                            <div className='table-responsive'>
                                <table className="table ">
                                    <thead>
                                        <tr>
                                            <th className='text-center'>SL.NO</th>
                                            <th>Employee </th>
                                            <th>Bug title </th>
                                            <th>Task title </th>
                                            <th>Task Description</th>
                                            <th>Start date</th>
                                            <th>End date</th>
                                            <th>Task status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {task.map((t, index) => (
                                            <tr key={t._id}>
                                                <td>{index + 1}</td>
                                                <td>{t.emp_id?.emp_name}</td>
                                                <td>{t.bug_id?.bug_title}</td>
                                                <td>{t.task_title}</td>
                                                <td style={{
                                                    whiteSpace: "normal",
                                                    wordWrap: "break-word",
                                                    wordBreak: "break-word",
                                                    maxWidth: "300px"
                                                }}>{t.task_desc}</td>
                                                <td>{new Date(t.task_start_date).toLocaleDateString()}</td>
                                                <td>{new Date(t.task_end_date).toLocaleDateString()}</td>
                                                <td style={{
                                                    fontWeight: "bold",
                                                    color:
                                                        t.task_status === "open"
                                                            ? "red"
                                                            : t.task_status === "progress"
                                                                ? "orange"
                                                                : t.task_status === "completed"
                                                                    ? "green"
                                                                    : "black",
                                                }} >{t.task_status}</td>
                                                <td>
                                                    <Link to={`editTask/${t._id}`}>
                                                        <label className="badge badge-info">Edit</label>
                                                    </Link><br />
                                                    <label className="badge badge-danger" onClick={() => handleDelete(t._id)}>Delete</label>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 grid-margin stretch-card ">
                    <div className="card " >
                        <div className="card-body">
                            <h4 className="card-title">Add Task</h4>
                            {/* <p className="card-description"> Basic form layout </p> */}
                            <form className="forms-sample" onSubmit={handleSubmit}>

                                <div className="form-group">
                                    <label htmlFor="exampleSelectGender">employee Name</label>
                                    <select className="form-select" id="exampleSelectGender" name='emp_id'
                                        onChange={(e) => setNewtask({ ...newtask, emp_id: (e.target.value) })} value={newtask.emp_id}
                                    >
                                        <option value="">-- Select employee name --</option>
                                        {employee.map((e) => (
                                            <option key={e._id} value={e._id}>{e.emp_name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleSelectGender">Bug</label>
                                    <select className="form-select" id="exampleSelectGender" name='bug_id'
                                        onChange={(e) => setNewtask({ ...newtask, bug_id: (e.target.value) })} value={newtask.bug_id}

                                    >
                                        <option value="">-- Select bug  --</option>
                                        {bug.map((b) => (
                                            <option key={b._id} value={b._id}>{b.bug_title}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleInput">Task title</label>
                                    <input type="type" className="form-control" id="exampleInput" name='task_title'
                                        onChange={(e) => setNewtask({ ...newtask, task_title: (e.target.value) })} value={newtask.task_title}

                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="exampleInputDate1">Start date</label>
                                    <input type="date" className="form-control" id="exampleInputDate1" name='task_start_date'
                                        onChange={(e) => setNewtask({ ...newtask, task_start_date: (e.target.value) })} value={newtask.task_start_date}

                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleInputDate2">End date</label>
                                    <input type="date" className="form-control" id="exampleInputDate2" name='task_end_date'
                                        onChange={(e) => setNewtask({ ...newtask, task_end_date: (e.target.value) })} value={newtask.task_end_date}

                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleInputName">Task status</label>
                                    <select className="form-select" id="exampleSelectGender" name='task_status'
                                        onChange={(e) => setNewtask({ ...newtask, task_status: (e.target.value) })} value={newtask.task_status}

                                    >
                                        <option value="" disabled>-- Status  --</option>
                                        <option value="open">open</option>

                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="exampleTextarea1">Task description </label>
                                    <textarea className="form-control" id="exampleTextarea1" rows="3" name='task_desc'
                                        onChange={(e) => setNewtask({ ...newtask, task_desc: (e.target.value) })} value={newtask.task_desc}

                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                                <button className="btn btn-light" onClick={() => navigate(-1)}>Cancel</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Task