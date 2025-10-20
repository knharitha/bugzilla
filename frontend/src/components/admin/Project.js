import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'


const Project = () => {
  const[project,setProject]=useState([])
  const[client,setClient]=useState([])
  const[newproj,setNewproj]=useState({
    client_id:"",
    proj_name:"",
    completed_date:"",
    exp_date:"",
    proj_descr:""
  })

  useEffect(()=>{
    fetchClient()
    fetchProject()
  },[])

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
  const fetchClient=async()=>{
    try{
      const res=await axios.get('http://localhost:4000/api/clients/viewClient')
      console.log("fetched client",res.data)
      setClient(res.data)
    }
    catch(error){
              console.error('Error in fetchClient:', error.message);
    }
  }

  const handleSubmit=async(e)=>{
    e.preventDefault()
    await axios.post('http://localhost:4000/api/projects/addproj',newproj)
    window.alert("project added successfully");
    setNewproj({
    client_id:"",
    proj_name:"",
    completed_date:"",
    exp_date:"",
    proj_descr:""
    })
    fetchProject()
  }
const handleDelete=async(id)=>{
  await axios.delete(`http://localhost:4000/api/projects/delproj/${id}`)
}

  return (
    <div>
        <div className="page-header">
              <h2 className="page-title"> Project </h2>
        </div>
        <div className='row'>
              <div className="col-md-8 grid-margin stretch-card">

                <div className="card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                         <h4 className="card-title mb-0">View Projects</h4>
                        
                    </div>
                     <p className="card-description">Client details
                    </p>
                    <div className='table-responsive'>
                    <table className="table ">
                      <thead>
                        <tr>
                         <th>SL.NO</th>
                          <th>Name </th>
                          <th>Project name </th>
                          <th>Completed date </th>
                          <th>Maintenance expiry date</th>
                          <th>Project description</th>

                          <th>Actions</th>
                        </tr>
                      </thead>
                    <tbody>
                    {project.map((p, index) => (
                      <tr key={p._id}>
                        <td>{index + 1}</td>
                        <td>{p.client_id?.cl_name || "Unknown"}</td>
                        <td>{p.proj_name}</td>
                        <td>{new Date(p.completed_date).toLocaleDateString()}</td>
                        <td>{new Date(p.exp_date).toLocaleDateString()}</td>
                        <td>{p.proj_descr}</td>
                        <td>
                          <Link to={`editProj/${p._id}`}>
                            <label className="badge badge-info">Edit</label>
                          </Link>
                          <label className="badge badge-danger" onClick={()=>handleDelete(p._id)}>Delete</label>
                        </td>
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
                    <h4 className="card-title">Add Project</h4>
                    {/* <p className="card-description"> Basic form layout </p> */}
                    <form className="forms-sample" onSubmit={handleSubmit}>
                      <div className="form-group">
                        <label htmlFor="exampleSelectGender">Client Name</label>
                        <select className="form-select" id="exampleSelectGender" name='client_id'
                       onChange={(e)=>setNewproj({...newproj,client_id:(e.target.value)})} value={newproj.client_id}
                        >
                        <option value="">-- Select client name --</option>
                          {client.map((c)=>(
                              <option key={c._id} value={c._id}>{c.cl_name}</option>
                          ))}
                        </select>
                      </div>
                      <div className='row'>
                        <div className='col'>
                       <div className="form-group">
                        <label htmlFor="exampleInputName">Project Name</label>
                        <input type="text"  className="form-control" id="exampleInputName" placeholder=" Name of the project" name='proj_name'
                       onChange={(e)=>setNewproj({...newproj,proj_name:(e.target.value)})} value={newproj.proj_name}
                        
                        />
                      </div>
                    </div>

                        </div>
                      
                      <div className="form-group">
                        <label htmlFor="exampleInputDate1">Completed date</label>
                        <input type="date"  className="form-control" id="exampleInputDate1"  name='completed_date'
                       onChange={(e)=>setNewproj({...newproj,completed_date:(e.target.value)})} value={newproj.completed_date}
                        
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="exampleInputDate2">Maintenance expiry date</label>
                        <input type="date"  className="form-control" id="exampleInputDate2"  name='exp_date'
                       onChange={(e)=>setNewproj({...newproj,exp_date:(e.target.value)})} value={newproj.exp_date}
                        
                        />
                      </div>
                  
                      <div className="form-group">
                        <label htmlFor="exampleTextarea1">Project description</label>
                        <textarea className="form-control" id="exampleTextarea1" rows="4" name='proj_descr'
                       onChange={(e)=>setNewproj({...newproj,proj_descr:(e.target.value)})} value={newproj.proj_descr}
                     
                        ></textarea>
                      </div>
                     
                      <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                      <button className="btn btn-light">Cancel</button>
                    </form>
                  </div>
                </div>
              </div>
                </div>
    </div>
  )
}

export default Project