import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const BugsAdd = () => {
const email = localStorage.getItem("userEmail");
  const[bugs,setBugs]=useState({
    project_id:'',
    bug_type:'',
    bug_priority:'',
    bug_status:'',
    bug_title:'',
    bug_descr:'',
    posted_by:email,
    exp_completed_date:'',
    amount:'',
  })
const navigate=useNavigate()

  
const [project,setProject]=useState([])
   const fetchProject=async()=>{
    try{
    const res=await axios.get('http://localhost:4000/api/projects/proj')
    console.log("fetched project",res.data)
    setProject(res.data)
    }
    catch(error){
      console.error('error in fetching projcts',error)
    }
  }

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.entries(bugs).forEach(([key, value]) => data.append(key, value));

    try {
      await axios.post("http://localhost:4000/api/client_dash/add_bugs", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Bugsheet added successfully!");
      navigate("/client/bug_sheet"); // redirect to list
    } catch (err) {
      console.error(err);
      alert("Failed to add bugsheet");
    }
  };
  useEffect(()=>{
    fetchProject()
  },[])
  return (
    <div>
        <div className="page-header">
             
               <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">Client</li>
                  <li className="breadcrumb-item active" aria-current="page">Bugsheet</li>
                </ol>
              </nav>
        </div>
        <div className="col-md-12 grid-margin stretch-card">
  <div className="card">
    <div className="card-body">
      <h4 className="card-title">Add Bugsheet </h4>

      <form className="forms-sample mt-5"  onSubmit={handleSubmit} encType='multipart/form-data'>
        {/* Row 1 - Client Name & Project Name */}
        <div className="row">
          <div className="col">
            <div className="form-group">
              <label htmlFor="exampleSelectname">Project Name</label>
              <select
                className="form-select"
                id="exampleSelectname"
                name="project_id" 
                onChange={(e)=>{setBugs({...bugs,project_id:(e.target.value)})}} value={bugs.project_id}
                 >
                <option value="">--select project name</option>
                {project.map((p)=>(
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
                 onChange={(e)=>{setBugs({...bugs,bug_type:(e.target.value)})}} value={bugs.bug_type}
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
                 onChange={(e)=>{setBugs({...bugs,bug_priority:(e.target.value)})}} value={bugs.bug_priority}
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
                 onChange={(e)=>{setBugs({...bugs,bug_status:(e.target.value)})}} value={bugs.bug_status}
                >
                <option value="" disabled>--select status --</option>
                <option value="open">Open</option>
                
              </select>
            </div>
          </div>
        </div>
        <hr style={{borderTop: "2px solid #6c757d",opacity: "0.5"}} className="my-3"/>

        {/* Row 2 - Dates */}
        <div className="row">
            <div className='col'>
                <div className="form-group">
                        <label htmlFor="exampleInputUsername1">Bug title</label>
                        <input type="text" className="form-control" id="exampleInputUsername1" placeholder="about bug" name="bug_title" 
                         onChange={(e)=>{setBugs({...bugs,bug_title:(e.target.value)})}} value={bugs.bug_title}/>
                </div>
            </div>
            <div className='col'>
                <div className="form-group">
                        <label htmlFor="examplepostedby">posted by</label>
                        <input type="text" className="form-control" id="examplepostedby" placeholder="posted by" name="posted_by" 
                          onChange={(e)=>{setBugs({...bugs,posted_by:(e.target.value)})}} value={bugs.posted_by}/>

                </div>
            </div>
            </div>

        <div className='row'>
          <div className="col">
            <div className="form-group">
              <label htmlFor="exampleInputDate2">Expected completion Date</label>
              <input
                type="date"
                className="form-control"
                id="exampleInputDate2"
                name="exp_completed_date"
                 onChange={(e)=>{setBugs({...bugs,exp_completed_date:(e.target.value)})}} 
                value={bugs.exp_completed_date ? new Date(bugs.exp_completed_date).toISOString().split("T")[0]: ""}/>

            </div>
          </div>
          <div className='col'>
                <div className="form-group">
                        <label htmlFor="exampleAmount">Amount</label>
                        <input type="number" className="form-control" id="exampleAmount" placeholder="amount to complete" name="amount" 
                       onChange={(e)=>{setBugs({...bugs,amount:Number(e.target.value)})}}  value={bugs.amount}/>
                </div>
            </div>
        </div>

        {/* Row 3 - Description */}
        <div className='row'>
        <div className='col'>
        <div className="form-group mt-3">
          <label htmlFor="exampleTextarea1">Bug  Description</label>
          <textarea
            className="form-control"
            id="exampleTextarea1"
            rows="4"
            name="bug_descr"
               onChange={(e)=>{setBugs({...bugs,bug_descr:(e.target.value)})}} value={bugs.bug_descr}>
            
          </textarea>
        </div>
        </div>
        <div className='col'>
        <div class="form-group mt-3">
          <label htmlFor="exampleTextarea1">Error Image</label>

      <div class="input-group-append">
        <div class="input-group-text">
         <input
          type="file"
          name="bug_image" accept='image/*'
        onChange={(e) => setBugs({...bugs, bug_image: e.target.files[0]})}
        />

        </div>
      </div>
      
    </div>
        </div>
        </div>

        {/* Buttons */}
        <div className="mt-4">
          <button type="submit" className="btn btn-gradient-success me-2">
            Submit
          </button>
          <button type="reset" className="btn btn-light" onClick={()=>navigate(-1)}>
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

export default BugsAdd