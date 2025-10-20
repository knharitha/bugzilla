import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditEmployee = () => {
    const[employee,setEmployee]=useState({
        emp_name:'',email_id:'',emp_phone:'',emp_address:'',emp_gender:'',password:''
    })
    const {id}=useParams()
    const navigate=useNavigate()
    useEffect(()=>{
        const fetchEmployee=async()=>{
            const res=await axios.get(`http://localhost:4000/api/employee/editEmp/${id}`)
            setEmployee(res.data)
        }
        fetchEmployee()
    },[id])
    const handleUpdate=async(e)=>{
        e.preventDefault()
        await axios.put(`http://localhost:4000/api/employee/updateEmp/${id}`,employee)
        navigate('/admin/employee')
        
    }
    
  return (
    <div>
        <div className="page-header">
              <h3 className="page-title"> Employee  </h3>
              
            </div>
            <div className="card">
                  <div className="card-body">
                    <h4 className="card-title">Edit Employee</h4>
                    {/* <p className="card-description"> Basic form layout </p> */}
                    <form className="forms-sample" onSubmit={handleUpdate} >
                      <div className="form-group">
                        <label htmlFor="exampleInputUsername1">Name</label>
                        <input type="text" className="form-control" id="exampleInputUsername1" placeholder="Name" name="emp_name" 
                        onChange={(e)=>setEmployee({...employee,emp_name:(e.target.value)})} value={employee.emp_name}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="exampleInputUsername1">Phone number</label>
                        <input type="number" className="form-control" id="exampleInputUsername1" placeholder="Name" name="emp_phone"
                        onChange={(e)=>setEmployee({...employee,emp_phone:Number(e.target.value)})} value={employee.emp_phone}
                         />
                      </div>
                      <div className="form-group">
                        <label htmlFor="exampleSelectGender">Gender</label>
                        <select className="form-select" id="exampleSelectGender" name='emp_gender '
                        onChange={(e)=>setEmployee({...employee,emp_gender:(e.target.value)})} value={employee.emp_gender}
                        >
                        <option value="">-- Select Gender --</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="exampleTextarea1">Address</label>
                        <textarea className="form-control" id="exampleTextarea1" rows="4" name='emp_address'
                        onChange={(e)=>setEmployee({...employee,emp_address:(e.target.value)})} value={employee.emp_address}
                        ></textarea>
                      </div>
           
                      <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                      <button className="btn btn-light">Cancel</button>
                    </form>
                  </div>
                </div>
    </div>
  )
}

export default EditEmployee