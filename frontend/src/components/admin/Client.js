import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Client = () => {
  const [clients, setClients] = useState([])
  const [client, setClient] = useState({
    cl_name: '',
    email_id: '',
    cl_addr: '',
    cl_phone: '',
    password: ''
  })
  const fetchClient = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/clients/viewClient')
      setClients(res.data)
    }
    catch (error) {
      console.error('Error in fetchClient:', error.message);
    }
  }
  useEffect(() => {
    fetchClient()
  }, []) // <== This is critical



  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/api/clients/addClient', client)
      window.alert("Client added successfully");
      console.log(setClient);
      setClient({
         cl_name: '', 
         email_id: '', 
         cl_addr: '', 
         cl_phone: '', 
         password: '' 
        });
      fetchClient();
    } 
    catch (err) {
      if (err.response?.status === 409) {
        window.alert("Client already exists");
      } else {
        window.alert("Error adding client");
      }
      console.error(err);
    }
  };
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:4000/api/clients/delClient/${id}`)
  }
  return (
    <div>
      <div className="page-header">
        <h2 className="page-title"> Client </h2>
      </div>
      <div className='row'>
        <div className="col-md-8 grid-margin stretch-card">

          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="card-title mb-0">View Client</h4>
              </div>
              <p className="card-description">Client details
              </p>
              <div className='table-responsive'>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>SL.NO</th>
                      <th>Name </th>
                      <th>Address </th>
                      <th>Email </th>
                      <th>Phone</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((i, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{i.cl_name}</td>
                        <td>{i.cl_addr}</td>
                        <td>{i.email_id}</td>
                        <td>{i.cl_phone}</td>
                        <td className='g-3'>
                          <Link to={`editCl/${i._id}`}>
                            <label className="badge badge-info">Edit</label></Link>
                          <label className="badge badge-danger" onClick={() => handleDelete(i._id)}>Delete</label></td>

                      </tr>

                    ))}



                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Add Client</h4>
              {/* <p className="card-description"> Basic form layout </p> */}
              <form className="forms-sample" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="exampleInputUsername1">Name</label>
                  <input type="text" className="form-control" id="exampleInputUsername1" value={client.cl_name} placeholder="Name" name="cl_name"
                    onChange={(e) => setClient({ ...client, cl_name: (e.target.value) })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="exampleTextarea1">Address</label>
                  <textarea className="form-control" id="exampleTextarea1" value={client.cl_addr} rows="4" name='cl_addr'
                    onChange={(e) => setClient({ ...client, cl_addr: (e.target.value) })}

                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="exampleInputEmail1">Email address</label>
                  <input type="email" value={client.email_id} className="form-control" id="exampleInputEmail1" placeholder="Email" name='email_id'
                    onChange={(e) => setClient({ ...client, email_id: (e.target.value) })}

                  />
                </div>


                <div className="form-group">
                  <label htmlFor="exampleInputPhone">Phone number</label>
                  <input type="number" value={client.cl_phone} className="form-control" id="exampleInputPhone" placeholder="Name" name="cl_phone"
                    onChange={(e) => setClient({ ...client, cl_phone: (e.target.value) })}

                  />
                </div>
                <div className="form-group">
                  <label htmlFor="exampleInputPassword1">Password</label>
                  <input type="password" className="form-control" id="exampleInputPassword1" value={client.password} placeholder="Password" name='password'
                    onChange={(e) => setClient({ ...client, password: (e.target.value) })}

                  />
                </div>

                <button type="submit" className="btn btn-gradient-success me-2">Submit</button>
                <button className="btn btn-light">Cancel</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="progress">
                              <div className="progress-bar bg-danger" role="progressbar" style={{width: "75%"}} aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"></div>
                            </div> */}
    </div>
  )
}

export default Client