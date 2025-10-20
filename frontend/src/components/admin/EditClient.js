import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditClient = () => {
    const[client,setClient]=useState({
        cl_name: '', email_id: '', cl_addr: '', cl_phone: ''
    })
    const{id}=useParams()
    const navigate=useNavigate()
    
    useEffect(()=>{
    const fetchClient=async()=>{
      try{
        const res=await axios.get(`http://localhost:4000/api/clients/editClient/${id}`)
        setClient(res.data)
    }
   catch (error) {
      console.error("Fetch client failed:", error.message);
   }
  };
        fetchClient()
    
  },[id])

    const handleUpdate=async(e)=>{
        e.preventDefault()
        await axios.put(`http://localhost:4000/api/clients/updateClient/${id}`,client)
        navigate('/admin/client')
    }
  return (
    <div>
        <div className="col-md-12 grid-margin stretch-card">
                <div className="card">
                  <div className="card-body">
                    <h4 className="card-title">Edit Client</h4>
                    {/* <p className="card-description"> Basic form layout </p> */}
                    <form className="forms-sample" onSubmit={handleUpdate} >
                      <div className="form-group">
                        <label htmlFor="exampleInputUsername1">Name</label>
                        <input type="text" className="form-control" id="exampleInputUsername1" placeholder="Name" name="cl_name" 
                        onChange={(e)=>setClient({...client,cl_name:(e.target.value)})}  value={client.cl_name}
                        />
                        <div className="form-group">
                        <label htmlFor="exampleTextarea1">Address</label>
                        <textarea className="form-control" id="exampleTextarea1" rows="4" name='cl_addr'
                        onChange={(e)=>setClient({...client,cl_addr:(e.target.value)})}  value={client.cl_addr}
                        
                        ></textarea>
                      </div>
                      
                      </div>
                      <div className="form-group">
                        <label htmlFor="exampleInputEmail1">Email address</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" placeholder="Email" name='email_id'
                        onChange={(e)=>setClient({...client,email_id:(e.target.value)})}   value={client.email_id}
                        
                        />
                      </div>
                     
                  
                      <div className="form-group">
                        <label htmlFor="exampleInputPhone">Phone number</label>
                        <input type="number" className="form-control" id="exampleInputPhone" placeholder="Phone number" name="cl_phone"
                        onChange={(e)=>setClient({...client,cl_phone:(e.target.value)})}   value={client.cl_phone}
                        
                         />
                      </div>
                      
                     
                      <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                      <button className="btn btn-light">Cancel</button>
                    </form>
                  </div>
                </div>
              </div>
    </div>
  )
}

export default EditClient