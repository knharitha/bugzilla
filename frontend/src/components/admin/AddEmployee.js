import React from 'react'
import  { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';

const AddEmployee = () => {
  const navigate=useNavigate()
  const[employee,setEmployee]=useState({
    emp_name:'',email_id:'',emp_phone:'',emp_address:'',emp_gender:'',password:''
  })
  const handleSubmit=async(e)=>{
    e.preventDefault()
    console.log('Sending employee:', employee);
    await axios.post(` http://localhost:4000/api/employee/addEmp`,employee)
    window.confirm("Employee added successfully");
    setEmployee({
      emp_name:'',email_id:'',emp_phone:'',emp_address:'',emp_gender:'',password:''
    })
    navigate('/admin/employee')
  }
  return (
    <div>
        <div className="page-header">
              <h3 className="page-title"> Employee  </h3>
              
            </div>
            <div className="card col-8 d-flex justify-content-center">
                  <div className="card-body">
                    <h4 className="card-title">Add Employee</h4>
                    {/* <p className="card-description"> Basic form layout </p> */}
                    <form className="forms-sample" onSubmit={handleSubmit}>
                      <div className="form-group">
                        <label htmlFor="exampleInputUsername1">Name</label>
                        <input type="text" className="form-control" id="exampleInputUsername1" placeholder="Name" name="emp_name" 
                        onChange={(e)=>setEmployee({...employee,emp_name:(e.target.value)})} value={employee.emp_name}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="exampleInputEmail1">Email address</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" placeholder="Email" name='email_id'
                        onChange={(e)=>setEmployee({...employee,email_id:(e.target.value)})} value={employee.email_id}
                        />
                      </div>
                     
                      {/* <div className="form-group">
                        <label htmlFor="exampleInputConfirmPassword1">Confirm Password</label>
                        <input type="password" className="form-control" id="exampleInputConfirmPassword1" placeholder="Password"/>
                      </div> */}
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
                       <div className="form-group">
                        <label htmlFor="exampleInputPassword1">Password</label>
                        <input type="password" className="form-control" id="exampleInputPassword1" placeholder="Password" name='password'
                        onChange={(e)=>setEmployee({...employee,password:(e.target.value)})} value={employee.password}
                        />
                      </div>
           
                      <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                      <button className="btn btn-light">Cancel</button>
                    </form>
                  </div>
                </div>
    </div>
  )
}

export default AddEmployee