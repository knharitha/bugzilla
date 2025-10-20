import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const CompletedTask = () => {
     const [tasks, setTasks] = useState([]);
      const email = localStorage.getItem("userEmail");
    
      useEffect(() => {
        axios.get(`http://localhost:4000/api/emp_dash/completedTask/${email}`)
          .then(res => setTasks(res.data))
          .catch(err => console.error("Error fetching completed tasks:", err));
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
                      <th>Bug title</th>
                      <th>Task Title</th>
                      <th>Description</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Status</th>
                    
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
                          )}
                        </td>
                        <td>{t.bug_id?.bug_type}</td>
                        <td>{t.bug_id?.bug_title}</td>

                        <td>{t.task_title}</td>
                        <td>{t.task_desc}</td>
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
                                            }}
                        >{t.task_status}</td>
                        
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

export default CompletedTask