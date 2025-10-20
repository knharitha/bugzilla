import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {Link, useNavigate } from 'react-router-dom'

const BugReport = () => {
    const navigate = useNavigate()
    const [report, setReport] = useState([])
    const [bugreport, setBugreport] = useState({
        bug_id: '', work_percentage: '', report_remark: ''
    })
    const [bug, setBug] = useState([])
    const email = localStorage.getItem('userEmail')
    const fetchReport=async(e)=>{
            try{
            const repres=await axios.get(`http://localhost:4000/api/emp_dash/getReport/${email}`)
            setReport(repres.data)
            }
            catch(err){
                console.error('error in fetching bug reports',err)
            }
        }
    useEffect((e) => {
        const fetchBugs = async () => {
            const res = await axios.get('http://localhost:4000/api/bugsheet/view')
            setBug(res.data)
        }
        
        fetchBugs()
        fetchReport()
    }, [email])
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await axios.post(`http://localhost:4000/api/emp_dash/addReport/${email}`, bugreport)
            alert('bug report added succefully')
            setBugreport({
                bug_id: '', work_percentage: '', report_remark: ''

            })
            fetchReport();
        }
        catch (err) {
            console.error('error saving report', err)
        }
    }
    const handleDelete=async(id)=>{
        try{
        await axios.delete(`http://localhost:4000/api/emp_dash/deleteReport/${id}`)
        alert('deleted successfully')
        fetchReport()
        }
        catch(err){
            console.error('cannot deleted',err)
        }
    }
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title"> Bug working report </h2>
            </div>
            <div className='row  no-gutter'>
                <div className="col-md-8 grid-margin stretch-card">

                    <div className="card">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4 className="card-title mb-0">List Bug working report</h4>

                            </div>
                            <p className="card-description">Working bug report details
                            </p>
                            <div className='table-responsive'>
                                <table className="table ">
                                    <thead>
                                        <tr>
                                            <th className='text-center'>SL.NO</th>
                                            <th>Employee </th>
                                            <th>Bug title </th>
                                            <th>Report Date </th>
                                            <th>Work <br/>percentage</th>
                                            <th>report remark</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {report.map((r, index) => (
                                            <tr key={r._id}>
                                                <td>{index + 1}</td>
                                                <td>{r.emp_id?.emp_name}</td>
                                                <td>{r.bug_id?.bug_title}</td>
                                                <td>{new Date(r.report_date).toISOString().split('T')[0].split('-').reverse().join('/')}</td>
                                                <td>{r.work_percentage}</td>
                                                <td>{r.report_remark}</td>
                                                <td> <Link to={`edit_report/${r._id}`}>
                                                        <label className="badge badge-info">Edit</label>
                                                    </Link><br />
                                                    <label className="badge badge-danger" onClick={()=>handleDelete(r._id)}>Delete</label></td>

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
                            <h4 className="card-title">Add Bug working report</h4>
                            {/* <p className="card-description"> Basic form layout </p> */}
                            <form className="forms-sample" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="exampleSelectGender">Bug type</label>
                                    <select className="form-select" id="exampleSelectGender" name='bug_id'
                                    onChange={(e)=>setBugreport({...bugreport,bug_id:(e.target.value)})} value={bugreport.bug_id}
                                    >
                                        <option value="">-- Select bug type --</option>
                                        {bug.map((b)=>(
                                            <option key={b._id} value={b._id}>{b.bug_title}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleInput">Work percentage</label>
                                    <input type="type" className="form-control" id="exampleInput" name='work_percentage'
                                    onChange={(e)=>setBugreport({...bugreport,work_percentage:(e.target.value)})} value={bugreport.work_percentage}

                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="exampleText">Report remark</label>
                                    <input type="text" className="form-control" id="exampleText" name='report_remark'
                                    onChange={(e)=>setBugreport({...bugreport,report_remark:(e.target.value)})} value={bugreport.report_remark}

                                    />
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

export default BugReport