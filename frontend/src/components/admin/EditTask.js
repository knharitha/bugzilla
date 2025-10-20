import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditTask = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [employee, setEmployee] = useState([])
    const [task, setTask] = useState({
        emp_id: '',
        bug_id: '',
        task_title: '',
        task_desc: '',
        task_start_date: '',
        task_end_date: '',
        task_status: ''
    })
    const [bug, setBug] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            try {

                const bugres = await axios.get('http://localhost:4000/api/bugsheet/view')
                setBug(bugres.data)
                const empres = await axios.get('http://localhost:4000/api/employee/viewEmp')
                setEmployee(empres.data)
                const taskres = await axios.get(`http://localhost:4000/api/task/edit_task/${id}`)
                setTask(taskres.data)
            }

            catch (error) {
                console.error('could not fetch details', error)
                alert("could not fetch details")
            }
        }

        fetchData()
    }, [id])
    const handleUpdate = async (e) => {
        e.preventDefault()
        try {
            await axios.put(`http://localhost:4000/api/task/update_task/${id}`, task)
            window.alert('task updated succeffuly')
            navigate('/admin/task')
        }
        catch (error) {
            console.error('caanot update task')
            alert('cannot update')
        }
    }

    return (
        <div>
            <div className="col-md-10 grid-margin stretch-card ">
                <div className="card " >
                    <div className="card-body">
                        <h4 className="card-title">Edit Task</h4>
                        {/* <p className="card-description"> Basic form layout </p> */}
                        <form className="forms-sample" onSubmit={handleUpdate}>

                            <div className="form-group">
                                <label htmlFor="exampleSelectGender">employee Name</label>
                                <select className="form-select" id="exampleSelectGender" name='emp_id'
                                    onChange={(e) => setTask({ ...task, emp_id: (e.target.value) })} value={task.emp_id}
                                >
                                    {employee.map((e) => (
                                        <option key={e._id} value={e._id}>{e.emp_name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="exampleSelectGender">Bug</label>
                                <select className="form-select" id="exampleSelectGender" name='bug_id'
                                    onChange={(e) => setTask({ ...task, bug_id: (e.target.value) })} value={task.bug_id}

                                >
                                    {bug.map((b) => (
                                        <option key={b._id} value={b._id}>{b.bug_title}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="exampleInput">Task title</label>
                                <input type="type" className="form-control" id="exampleInput" name='task_title'
                                    onChange={(e) => setTask({ ...task, task_title: (e.target.value) })} value={task.task_title}

                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="exampleInputDate1">Start date</label>
                                <span style={{ color: "green", fontWeight: "normal", marginLeft:"50px" }}>
                                {task.task_start_date
                                ? `(${new Date(task.task_start_date).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                    })})`
                                : ""}</span>
                                <input type="date" className="form-control" id="exampleInputDate1" name='task_start_date'
                                    onChange={(e) => setTask({ ...task, task_start_date: (e.target.value) })} value={task.task_start_date}

                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="exampleInputDate2">End date</label>
                                <span style={{ color: "green", fontWeight: "normal", marginLeft:"50px" }}>
                                {task.task_end_date
                                ? `(${new Date(task.task_end_date).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                    })})`
                                : ""}</span>
                                <input type="date" className="form-control" id="exampleInputDate2" name='task_end_date'
                                    onChange={(e) => setTask({ ...task, task_end_date: (e.target.value) })} value={task.task_end_date}

                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="exampleInputName">Task status</label>
                                <select className="form-select" id="exampleSelectGender" name='task_status'
                                    onChange={(e) => setTask({ ...task, task_status: (e.target.value) })} value={task.task_status}

                                >
                                    <option value="" disabled>-- Status  --</option>
                                    <option value="open">open</option>

                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="exampleTextarea1">Task description </label>
                                <textarea className="form-control" id="exampleTextarea1" rows="3" name='task_desc'
                                    onChange={(e) => setTask({ ...task, task_desc: (e.target.value) })} value={task.task_desc}

                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                            <button className="btn btn-light" onClick={() => navigate(-1)}>Cancel</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditTask