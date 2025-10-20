import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditProject = () => {
    const[client,setClient]=useState([])
    const[proj,setProj]=useState({
    client_id:"",
    proj_name:"",
    completed_date:"",
    exp_date:"",
    proj_descr:""
    })
    const{id}=useParams()
    const navigate=useNavigate()

    const fetchProject=async()=>{
    try{
    const res=await axios.get(`http://localhost:4000/api/projects/edit/${id}`)
    console.log("fetched project",res.data)
    setProj(res.data)
    }
    catch(error){
      console.error('error in fetching projcts',error)
    }
  }
  const fetchClient=async()=>{
      try{
        const res=await axios.get(`http://localhost:4000/api/clients/viewClient`)
        setClient(res.data)
    }
   catch (error) {
      console.error("Fetch client failed:", error.message);
   }
  }
  useEffect(()=>{
    fetchProject();
    fetchClient();
  },[id])
    

  const handleUpdate=async(e)=>{
    try{
    e.preventDefault()
    await axios.put(`http://localhost:4000/api/projects/update/${id}`,proj)
    window.alert("update succeffuly")
    navigate('/admin/project')
    
  }
  catch(err){
    console.error("could not update the project")
    alert("something wrong ! error occured")
  }
}
  return (
    <div>
       <div className="col-md-12 grid-margin stretch-card">
  <div className="card">
    <div className="card-body">
      <h4 className="card-title">Edit Project</h4>

      <form className="forms-sample" onSubmit={handleUpdate}>
        {/* Row 1 - Client Name & Project Name */}
        <div className="row">
          <div className="col">
            <div className="form-group">
              <label htmlFor="exampleSelectGender">Client Name</label>
              <select
                className="form-select"
                id="exampleSelectGender"
                name="client_id"
                onChange={(e) =>
                  setProj({ ...proj, client_id: e.target.value })
                }
                value={proj.client_id}
              >
                <option value="">{proj.client_id?.cl_name}</option>
                {client.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.cl_name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="exampleInputName">Project Name</label>
              <input
                type="text"
                className="form-control"
                id="exampleInputName"
                placeholder="Name of the project"
                name="proj_name"
                onChange={(e) =>
                  setProj({ ...proj, proj_name: e.target.value })
                }
                value={proj.proj_name}
              />
            </div>
          </div>
        </div>

        {/* Row 2 - Dates */}
        <div className="row">
          <div className="col">
            <div className="form-group">
              <label htmlFor="exampleInputDate1">Completed Date</label>
              <span style={{ color: "green", fontWeight: "normal", marginLeft:"50px" }}>
                {proj.completed_date
                ? `(${new Date(proj.completed_date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    })})`
                : ""}</span>
              <input
                type="date"
                className="form-control"
                id="exampleInputDate1"
                name="completed_date"
                onChange={(e) =>
                  setProj({ ...proj, completed_date: e.target.value })
                }
                value={proj.completed_date}
              />
            </div>
          </div>

          <div className="col">
            <div className="form-group">
              <label htmlFor="exampleInputDate2">Maintenance Expiry Date</label>
              <span style={{ color: "green", fontWeight: "normal", marginLeft:"50px" }}>
                {proj.completed_date
                ? `(${new Date(proj.completed_date).toLocaleDateString("en-GB", {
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
                name="exp_date"
                onChange={(e) =>
                  setProj({ ...proj, exp_date: e.target.value })
                }
                value={proj.exp_date}
              />
            </div>
          </div>
        </div>

        {/* Row 3 - Description */}
        <div className="form-group mt-3">
          <label htmlFor="exampleTextarea1">Project Description</label>
          <textarea
            className="form-control"
            id="exampleTextarea1"
            rows="4"
            name="proj_descr"
            onChange={(e) =>
              setProj({ ...proj, proj_descr: e.target.value })
            }
            value={proj.proj_descr}
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="mt-4">
          <button type="submit" className="btn btn-gradient-success me-2">
            Submit
          </button>
          <button type="button" className="btn btn-light">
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

export default EditProject