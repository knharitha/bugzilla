import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const CompletedBug = () => {
    const [bugs, setBugs] = useState([])
    useEffect(() => {
        const fetchBugs = async () => {
            const res = await axios.get('http://localhost:4000/api/bugsheet/completed_bugs')
            setBugs(res.data)
        }
        fetchBugs()
    })
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Completed Bugs </h2>
            </div>
            <div className="col-md-12 grid-margin stretch-card">
                <div className="card">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h4 className="card-title mb-0">List of completed bugs</h4>
                        </div>
                        <div className='table-responsive'>
                            <table className="table ">
                                <thead>
                                    <tr>
                                        <th className='text-center'>SL.NO</th>
                                        <th>Project </th>
                                        <th>Bug Type</th>
                                        <th>Bug priority</th>
                                        <th>Bug title </th>
                                        <th>Posted by </th>
                                        <th>Completed date</th>
                                        <th>Amount</th>
                                        <th>Bug status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bugs.map((b, index) => (
                                        <tr key={b._id}>
                                            <td>{index + 1}</td>
                                            <td>{b.project_id?.proj_name || "unknown"}</td>
                                            <td>{b.bug_type}</td>
                                            <td>{b.bug_priority}</td>
                                            <td>{b.bug_title}</td>
                                            <td>{b.posted_by}</td>
                                            <td>{new Date(b.com_date).toLocaleDateString()}</td>
                                            <td>{b.amount}</td>
                                            <td style={{
                                                fontWeight: "bold",
                                                color:
                                                    b.bug_status === "open"
                                                        ? "red"
                                                        : b.bug_status === "progress"
                                                            ? "orange"
                                                            : b.bug_status === "completed"
                                                                ? "green"
                                                                : "black",
                                            }}>{b.bug_status}</td>
                                            <td>
                                               
                                                {b.isPaid ? (
                                                    <label className='badge badge-success'>paid</label>
                                                ):(
                                                <Link to={`payNow/${b._id}`}>
                                                <button className=" badge badge-warning">Pay <br/>now</button>
                                                </Link>
                                                    )}
                                                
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
    )
}

export default CompletedBug