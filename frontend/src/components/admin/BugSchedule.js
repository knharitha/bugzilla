import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

const BugSchedule = () => {
    const[employee,setEmployee]=useState([])
    const[bug,setBug]=useState([])
    const navigate=useNavigate()
    const[schedule,setSchedule]=useState([])
    const[schs,setSchs]=useState({
        emp_id:'',
        bug_id:'',
        start_date:'',
        end_date:'',
        sh_status:'',
        sh_remark:''
    })
    const fetchBugs=async()=>{
         const res=await axios.get('http://localhost:4000/api/bugsheet/view')
         console.log("fetched bug",res.data)
         setBug(res.data)   
    }
    const fetchEmployee=async()=>{
         const res=await axios.get(`http://localhost:4000/api/employee/viewEmp`)
         console.log("fetched employee",res.data)
         setEmployee(res.data)
    }
    const fetchSchedules=async()=>{
        const res=await axios.get('http://localhost:4000/api/schedule/viewSch')
        console.log('fetched schedules',res.data)
        setSchedule(res.data) 
    }
    useEffect(()=>{
        fetchBugs();
        fetchEmployee();
        fetchSchedules();
    },[])

    const handleSubmit=async(e)=>{
        try{
        e.preventDefault()
        await axios.post('http://localhost:4000/api/schedule/addSch',schs)
        window.alert('scheduled successful')
        setSchs({
             emp_id:'',
            bug_id:'',
            start_date:'',
            end_date:'',
            sh_status:'',
            sh_remark:''
        })
        fetchSchedules();

        }
        catch(error){
            console.error("could not schedule bugs",error)
            alert("there is a problem in addding")
        }

    }
    const handleDelete=async(id)=>{
        await axios.delete(`http://localhost:4000/api/schedule/deleteSch/${id}`)
        alert("deleted succefully")
    }
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title"> Bug schedule </h2>
            </div>
            <div className='row'>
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
                                            <th>SL.NO</th>
                                            <th>Employee </th>
                                            <th>Bug title </th>
                                            <th>start date </th>
                                            <th>end date</th>
                                            <th>Schedule status</th>
                                            <th>Remarks</th>

                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {schedule.map((s,index)=>(
                                            <tr key={s._id}>
                                                <td>{index+1}</td>
                                                <td>{s.emp_id?.emp_name}</td>
                                                <td>{s.bug_id?.bug_title}</td>
                                                <td>{new Date(s.start_date).toLocaleDateString()}</td>
                                                <td>{new Date(s.end_date).toLocaleDateString()}</td>
                                                <td>{s.sh_status}</td>
                                                <td>{s.sh_remark}</td>
                                                <td>
                                                    <Link to={`edit_schedules/${s._id}`}>
                                                    <label className="badge badge-info">Edit</label>
                                                    </Link><br/>
                                                    <label className="badge badge-danger" onClick={()=>handleDelete(s._id)}>Delete</label>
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
                            <h4 className="card-title">Add Schedules</h4>
                            {/* <p className="card-description"> Basic form layout </p> */}
                            <form className="forms-sample" onSubmit={handleSubmit}>
                                
                                <div className="form-group">
                                    <label htmlFor="exampleSelectGender">employee Name</label>
                                    <select className="form-select" id="exampleSelectGender" name='emp_id'
                                    onChange={(e)=>setSchs({...schs,emp_id:(e.target.value)})} value={schs.emp_id}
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
                                    onChange={(e)=>setSchs({...schs,bug_id:(e.target.value)})} value={schs.bug_id}

                                    >
                                        <option value="">-- Select bug  --</option>
                                        {bug.map((b) => (
                                            <option key={b._id} value={b._id}>{b.bug_title}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="exampleInputDate1">Start date</label>
                                    <input type="date" className="form-control" id="exampleInputDate1" name='start_date'
                                    onChange={(e)=>setSchs({...schs,start_date:(e.target.value)})} value={schs.start_date}

                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleInputDate2">End date</label>
                                    <input type="date" className="form-control" id="exampleInputDate2" name='end_date'
                                    onChange={(e)=>setSchs({...schs,end_date:(e.target.value)})} value={schs.end_date}

                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleInputName">Schedule status</label>
                                    <input type="text"  className="form-control" id="exampleInputName" name='sh_status'
                                    onChange={(e)=>setSchs({...schs,sh_status:(e.target.value)})} value={schs.sh_status}
                                    
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="exampleTextarea1">remarks</label>
                                    <textarea className="form-control" id="exampleTextarea1" rows="3" name='st_remark'
                                    onChange={(e)=>setSchs({...schs,sh_remark:(e.target.value)})} value={schs.sh_remark}

                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                                <button className="btn btn-light" onClick={()=>navigate(-1)}>Cancel</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BugSchedule