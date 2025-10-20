import axios from 'axios'
import React, { useEffect, useState } from 'react'
// import {Link } from 'react-router-dom'


const BugReportView = () => {

    const [bugreport, setBugreport] = useState([])
    const [bugs, setBugs] = useState([])
    const [project, setProject] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            const repoRes = await axios.get('http://localhost:4000/api/bugsheet/bug_report')
            setBugreport(repoRes.data)
            const bugres = await axios.get('http://localhost:4000/api/bugsheet/view')
            setBugs(bugres.data)
            const projres = await axios.get('http://localhost:4000/api/projects/proj')
            setProject(projres.data)
        }
        fetchData()
    }, [])
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title"> Bug working report </h2>
            </div>
            <div className="col-md-12 grid-margin stretch-card">
                <div className="card">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h4 className="card-title mb-0">List Bug working report</h4>
                        </div>
                        <p className="card-description">schedule details
                        </p>
                        <div className='table-responsive'>
                            <table className="table ">
                                <thead>
                                    <tr>
                                        <th className='text-center'>SL.NO</th>
                                        <th>Employee </th>
                                        <th>Project tile</th>
                                        <th>Bug title </th>
                                        <th>Report Date </th>
                                        <th>Work <br />percentage</th>
                                        <th>report remark</th>

                                    </tr>
                                </thead>
                                <tbody>
                                    {bugreport.map((r, index) => (
                                        <tr key={r._id}>
                                            <td>{index + 1}</td>
                                            <td>{r.emp_id?.emp_name}</td>
                                            <td>{r.bug_id?.project_id?.proj_name}</td>
                                            <td>{r.bug_id?.bug_title}</td>
                                            <td>
                                                {new Date(r.report_date).toLocaleDateString('en-GB')}
                                            </td>
                                            <td>{r.work_percentage}</td>
                                            <td>{r.report_remark}</td>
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

export default BugReportView