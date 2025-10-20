import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const BugReportEdit = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const [bugreport, setBugreport] = useState({
        bug_id: '', work_percentage: '', report_remark: ''
    })
    const [bug, setBug] = useState([])
    useEffect((e) => {
        const fetchBugs = async () => {
            const res = await axios.get('http://localhost:4000/api/bugsheet/view')
            setBug(res.data)
        }
        const fetchReport = async () => {
            const res = await axios.get(`http://localhost:4000/api/emp_dash/editReport/${id}`)
            setBugreport(res.data)
        }
        fetchReport()
        fetchBugs();
    }, [id])
    const handleUpdate=async(e)=>{
        e.preventDefault()
        try{
            await axios.put(`http://localhost:4000/api/emp_dash/updateReport/${id}`,bugreport)
            window.alert('update success')
            navigate('/employee/bug_report')
        }
        catch(err){
            console.error('could not update bug report')
            alert('could not change')
        }
    }
    return (
        <div>
            <div className='d-flex justify-content-center align-items-center '>
                <div className="card " style={{ width: "50%" }}>
                    <div className="card-body">
                        <h4 className="card-title">Edit Bug working report</h4>
                        {/* <p className="card-description"> Basic form layout </p> */}
                        <form className="forms-sample" onSubmit={handleUpdate}>
                            <div className="form-group">
                                <label htmlFor="exampleSelectGender">Bug type</label>
                                <select className="form-select" id="exampleSelectGender" name='bug_id'
                                    onChange={(e) => setBugreport({ ...bugreport, bug_id: (e.target.value) })} value={bugreport.bug_id}
                                >
                                    {bug.map((b) => (
                                        <option key={b._id} value={b._id}>{b.bug_title}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="exampleInput">Work percentage</label>
                                <input type="type" className="form-control" id="exampleInput" name='work_percentage'
                                    onChange={(e) => setBugreport({ ...bugreport, work_percentage: (e.target.value) })} value={bugreport.work_percentage}

                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="exampleText">Report remark</label>
                                <input type="text" className="form-control" id="exampleText" name='report_remark'
                                    onChange={(e) => setBugreport({ ...bugreport, report_remark: (e.target.value) })} value={bugreport.report_remark}

                                />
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

export default BugReportEdit