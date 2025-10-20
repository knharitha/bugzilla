import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios';
const Employee = () => {
  const[employee,setEmployee]=useState([])
  const fetchEmployee=async()=>{
   try{

    const res=await axios.get(`http://localhost:4000/api/employee/viewEmp`)
    setEmployee(res.data)
  }
  catch(error){
        console.error('Error in fetchEmployee:', error.message);
       
  }
  }

  useEffect(()=>{
    fetchEmployee()
  })

  const handleDelete=async(id)=>{
    await axios.delete(`http://localhost:4000/api/employee/deleteEmp/${id}`)
  }
  return (
    <div>
              <div className="page-header">
              <h2 className="page-title"> Employee </h2>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="#">Tables</a></li>
                  <li className="breadcrumb-item active" aria-current="page">employee</li>
                </ol>
              </nav>
            </div>
            <div className="card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="card-title mb-0">View Employee</h4>
                        <Link to="add_employee" className="btn btn-gradient-primary btn-fw"  style={{ marginLeft: '1rem' }}>Add Employee</Link>
                      </div>
                      <div className="table-responsive" style={{ overflowX: 'auto' }}>

                    <table className="table mt-3"  style={{
      width: '100%',
      tableLayout: 'auto'
    }}>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email id.</th>
                          <th>Phone no.</th>
                          <th>Gender</th>
                          <th>Address</th>
                          <th>Action</th>

                        </tr>
                      </thead>
                      <tbody>
                        {employee.map((i,index)=>(
                        <tr key={index}>
                          <td>{i.emp_name}</td>
                          <td>{i.email_id}</td>
                          <td>{i.emp_phone}</td>
                          <td>{i.emp_gender}</td>
                          <td>{i.emp_address}</td>
                          <td className='g-3'>
                            <Link to={`edit_emp/${i._id}`}>
                            <label className="badge badge-info">Edit</label></Link>
                            <label className="badge badge-danger" onClick={()=>handleDelete(i._id)}>Delete</label></td>
                        </tr>
                        ))}
                       
                        
                      </tbody>
                    </table>
                    </div>
                  </div>
                </div>
    </div>
  )
}

export default Employee