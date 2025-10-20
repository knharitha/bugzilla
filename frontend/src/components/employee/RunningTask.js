import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const RunningTask = () => {
     const [tasks, setTasks] = useState([]);
      const email = localStorage.getItem("userEmail");
    
      useEffect(() => {
        axios.get(`http://localhost:4000/api/emp_dash/runningTask/${email}`)
          .then(res => setTasks(res.data))
          .catch(err => console.error("Error fetching running tasks:", err));
      }, [email]);
      console.log(tasks)
    
  return (
    <div>
         <div className="page-header">
        <h2 className="page-title">Task Assigned</h2>
      </div>

      <div className="row no-gutter">
        <div className="col-md-12 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title mb-0">View Schedule</h4>
              <p className="card-description">Schedule details</p>

              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th className="text-center">SL.NO</th>
                      <th>Image</th>
                      <th>Bug Type</th>
                      <th>Task Title</th>
                      <th>Description</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((t, index) => (
                      <tr key={t._id}>
                        <td className="text-center">{index + 1}</td>
                        <td>
                          {t.bug_id?.bug_image && (
                            <img src={`http://localhost:4000${t.bug_id?.bug_image}?t=${Date.now()}`} alt="Bug"
                              style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "0" }} />
                          )}<br/>
                          <Link className=" btn btn-inverse-primary " style={{width:"120px",fontSize:"14px", padding:"3px"}} to={`editImage/${t._id}`}>Change image</Link>
                        </td>
                        <td>{t.bug_id?.bug_type}</td>
                        <td>{t.task_title}</td>
                        <td>{t.task_desc}</td>
                        <td>{new Date(t.task_start_date).toLocaleDateString()}</td>
                        <td>{new Date(t.task_end_date).toLocaleDateString()}</td>
                        <td>{t.task_status}</td>
                        <td>
                          <Link to={`/employee/update_status/${t._id}`}>
                            <button className="btn btn-inverse-danger btn-sm px-2 py-1" style={{ fontSize: "12px", lineHeight: "14px" }} >
                              Update task<br />status</button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RunningTask