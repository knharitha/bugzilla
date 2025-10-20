import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const SchEdit = () => {
    const[schedule,setSchedule]=useState({
        emp_id:'',
        bug_id:'',
        start_date:'',
        end_date:'',
        sh_status:'',
        sh_remark:''
    })
    const navigate=useNavigate()
    const{id}=useParams()
    const [emp,setEmp]=useState([])
    const[bug,setBug]=useState([])
    useEffect(() => {
    const fetchData = async () => {
        const bugsRes = await axios.get('http://localhost:4000/api/bugsheet/view');
        setBug(bugsRes.data);

        const empRes = await axios.get(`http://localhost:4000/api/employee/viewEmp`);
        setEmp(empRes.data);

        const schRes = await axios.get(`http://localhost:4000/api/schedule/editSch/${id}`);
        setSchedule(schRes.data);
    };

    fetchData();
}, [id]);

    const handleUpdate=async(e)=>{
        e.preventDefault()
        await axios.put(`http://localhost:4000/api/schedule/updateSch/${id}`,schedule)
        alert('updated successfully')
        navigate('/admin/bugschedule')
    }
  return (
    <div>
        <div className="col-md-6 grid-margin stretch-card ">
                    <div className="card " >
                        <div className="card-body">
                            <h4 className="card-title">Edit Schedules</h4>
                            {/* <p className="card-description"> Basic form layout </p> */}
                            <form className="forms-sample" onSubmit={handleUpdate}>
                                
                                <div className="form-group">
                                    <label htmlFor="exampleSelectGender">employee Name</label>
                                    <select className="form-select" id="exampleSelectGender" name='emp_id'
                                    onChange={(e)=>setSchedule({...schedule,emp_id:(e.target.value)})} value={schedule.emp_id}
                                    >
                                        {emp.map((e) => (
                                            <option key={e._id} value={e._id}>{e.emp_name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleSelectGender">Bug</label>
                                    <select className="form-select" id="exampleSelectGender" name='bug_id'
                                    onChange={(e)=>setSchedule({...schedule,bug_id:(e.target.value)})} value={schedule.bug_id}

                                    >
                                        {bug.map((b) => (
                                            <option key={b._id} value={b._id}>{b.bug_title}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="exampleInputDate1">Start date</label>
                                    <span style={{ color: "green", fontWeight: "normal", marginLeft:"50px" }}>
                                {schedule.start_date
                                ? `(${new Date(schedule.start_date).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                    })})`
                                : ""}</span>
                                    <input type="date" className="form-control" id="exampleInputDate1" name='start_date'
                                    onChange={(e)=>setSchedule({...schedule,start_date:(e.target.value)})}     
                                    value={schedule.start_date ? schedule.start_date.split('T')[0] : ''}

                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleInputDate2">End date</label>
                                    <span style={{ color: "green", fontWeight: "normal", marginLeft:"50px" }}>
                                    {schedule.end_date
                                    ? `(${new Date(schedule.end_date).toLocaleDateString("en-GB", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                        })})`
                                    : ""}</span>
                                    <input type="date" className="form-control" id="exampleInputDate2" name='end_date'
                                    onChange={(e)=>setSchedule({...schedule,end_date:(e.target.value)})} 
                                    value={schedule.end_date? schedule.end_date.split('T')[0]:''}

                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleInputName">Schedule status</label>
                                    <input type="text"  className="form-control" id="exampleInputName" name='sh_status'
                                    onChange={(e)=>setSchedule({...schedule,sh_status:(e.target.value)})} value={schedule.sh_status}
                                    
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="exampleTextarea1">remarks</label>
                                    <textarea className="form-control" id="exampleTextarea1" rows="3" name='st_remark'
                                    onChange={(e)=>setSchedule({...schedule,sh_remark:(e.target.value)})} value={schedule.sh_remark}

                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                                <button className="btn btn-light" onClick={()=>navigate(-1)}>Cancel</button>
                            </form>
                        </div>
                    </div>
                </div>
    </div>
  )
}

export default SchEdit