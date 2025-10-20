import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const EditBug = () => {
  const navigate = useNavigate()
  const {id}=useParams()
  const [project, setProject] = useState([])
  const [bugs, setBugs] = useState({
     project_id:'',
    bug_type:'',
    bug_priority:'',
    bug_status:'',
    bug_title:'',
    bug_descr:'',
    posted_by:'admin@test.com',
    exp_completed_date:'',
    amount:'',
  })


  const fetchProject = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/projects/proj')
      console.log("fetched project", res.data)
      setProject(res.data)
    }
    catch (error) {
      console.error('error in fetching projcts', error)
    }
  }

  const fetchBugs = async () => {
    console.log(`Fetching: http://localhost:4000/api/bugsheet/edit/${id}`);
    const res = await axios.get(`http://localhost:4000/api/bugsheet/edit/${id}`)
    console.log('fetched bug details',res.data)
    setBugs(res.data)
  }
  const handleUpdate=async(e)=>{
    try{
    e.preventDefault()
    await axios.put(`http://localhost:4000/api/bugsheet/update/${id}`,bugs)
    window.alert('update successful')
    navigate('/admin/bugsheet')
    }
    catch(error){
      console.error("could not update")
      alert("update could not succeed")
    }
  }


  useEffect(() => {
    fetchProject();
    fetchBugs();
  }, [id])
  return (
    <div>
      <div className="col-md-12 grid-margin stretch-card">
        <div className="card">
          <div className="card-body">
            <h4 className="card-title">Edit Bugsheet </h4>

            <form className="forms-sample mt-5" onSubmit={handleUpdate}>
              {/* Row 1 - Client Name & Project Name */}
              <div className="row">
                <div className="col">
                  <div className="form-group">
                    <label htmlFor="exampleSelectname">Project Name</label>
                    <select
                      className="form-select"
                      id="exampleSelectname"
                      name="project_id"
                      onChange={(e) => { setBugs({ ...bugs, project_id: (e.target.value) }) }} value={bugs.project_id}
                    >
                      {project.map((p) => (
                        <option key={p._id} value={p._id}>{p.proj_name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="col">
                  <div className="form-group">
                    <label htmlFor="exampleSelecttype">Bug Type</label>
                    <select
                      className="form-select"
                      id="exampleSelecttype"
                      name="bug_type"
                      onChange={(e) => { setBugs({ ...bugs, bug_type: (e.target.value) }) }} value={bugs.bug_type}
                    >
                      <option value="">--select bug type</option>
                      <option value="mainwork">mainwork</option>
                      <option value="bugs">bugs</option>

                    </select>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col">
                  <div className="form-group">
                    <label htmlFor="exampleSelectprio">Bug priority</label>
                    <select
                      className="form-select"
                      id="exampleSelectprio"
                      name="bug_priority"
                      onChange={(e) => { setBugs({ ...bugs, bug_priority: (e.target.value) }) }} value={bugs.bug_priority}
                    >
                      <option value="">--select bug priority</option>
                      <option value="high">High</option>
                      <option value="medium">medium</option>
                      <option value="low">low</option>


                    </select>
                  </div>
                </div>

                <div className="col">
                  <div className="form-group">
                    <label htmlFor="exampleSelectGender">Bug status</label>
                    <select
                      className="form-select"
                      id="exampleSelectGender"
                      name="bug_status"
                      onChange={(e) => { setBugs({ ...bugs, bug_status: (e.target.value) }) }} value={bugs.bug_status}
                    >
                      <option value="" disabled>--select status --</option>
                      <option value="open">Open</option>
                      <option value="completed">Completed</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                </div>
              </div>
              <hr style={{ borderTop: "2px solid #6c757d", opacity: "0.5" }} className="my-3" />

              {/* Row 2 - Dates */}
              <div className="row">
                <div className='col'>
                  <div className="form-group">
                    <label htmlFor="exampleInputUsername1">Bug title</label>
                    <input type="text" className="form-control" id="exampleInputUsername1" placeholder="about bug" name="bug_title"
                      onChange={(e) => { setBugs({ ...bugs, bug_title: (e.target.value) }) }} value={bugs.bug_title} />
                  </div>
                </div>
                <div className='col'>
                  <div className="form-group">
                    <label htmlFor="examplepostedby">posted by</label>
                    <input type="text" className="form-control" id="examplepostedby" placeholder="posted by" name="posted_by"
                      onChange={(e) => { setBugs({ ...bugs, posted_by: (e.target.value) }) }} value={bugs.posted_by} readOnly />

                  </div>
                </div>
              </div>

              <div className='row'>
                <div className="col">
                  <div className="form-group">
                    <label htmlFor="exampleInputDate2">Expected completion Date</label>
                    <span style={{ color: "green", fontWeight: "normal", marginLeft:"50px" }}>
                {bugs.exp_completed_date
                ? `(${new Date(bugs.exp_completed_date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    })})`
                : ""}

                </span>
                    <input
                      type="date"
                      className="form-control"
                      id="exampleInputDate2"
                      name="exp_completed_date"
                      onChange={(e) => { setBugs({ ...bugs, exp_completed_date: (e.target.value) }) }} 
                      value={bugs.exp_completed_date ? new Date(bugs.exp_completed_date).toISOString().split("T")[0]: ""} />

                  </div>
                </div>
                <div className='col'>
                  <div className="form-group">
                    <label htmlFor="exampleAmount">Amount</label>
                    <input type="number" className="form-control" id="exampleAmount" placeholder="amount to complete" name="amount"
                      onChange={(e) => { setBugs({ ...bugs, amount: Number(e.target.value) }) }} value={bugs.amount} />
                  </div>
                </div>
              </div>

              {/* Row 3 - Description */}
              <div className='row'>
                <div className='col-6'>
                  <div className="form-group mt-3">
                    <label htmlFor="exampleTextarea1">Bug  Description</label>
                    <textarea
                      className="form-control"
                      id="exampleTextarea1"
                      rows="4"
                      name="bug_descr"
                      onChange={(e) => { setBugs({ ...bugs, bug_descr: (e.target.value) }) }} value={bugs.bug_descr}>

                    </textarea>
                  </div>
                </div>

              </div>

              {/* Buttons */}
              <div className="mt-4">
                <button type="submit" className="btn btn-gradient-success me-2">
                  Submit
                </button>
                <button type="reset" className="btn btn-light">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditBug