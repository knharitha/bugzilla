import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const Bugsheet = () => {

  const [bugs, setBugs] = useState([])
  const { id } = useParams()
  const fetchBugs = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/bugsheet/view')
      console.log("fetched bugs reported", res.data)
      if (res === '') {
        alert('no saved data')
      }
      setBugs(res.data)

    }
    catch (error) {
      console.error("could not fetch data", error)
      alert('could not get bug details')

    }
  }
  useEffect(() => {
    fetchBugs()
  }, [])



  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:4000/api/bugsheet/delete/${id}`)
    alert('bug details deleted successfully')
  }
  return (
    <div>
      <div className="page-header">
        <h2 className="page-title"> Bugsheet </h2>
      </div>
      <div className='row'>

        <div className="col-md-12 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="card-title mb-0">View Bugsheet</h4>
                <Link to="add_bugsheet" className="btn btn-gradient-primary btn-fw" style={{ marginLeft: '1rem' }}>Add Bugsheet</Link>


              </div>
              <p className="card-description">
              </p>
              <div class="table-container" style={{ overflowX: "auto" }}>

                <table className="table " style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th>SL.NO</th>
                      <th>Project name </th>
                      <th>Bug type</th>
                      <th>Bug priority</th>
                      <th>Bug status </th>
                      <th>Bug title</th>
                      <th>description</th>
                      <th>Posted by </th>
                      <th>exprected <br />Completed date</th>
                      <th>Amount</th>
                      <th>  Error image  </th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bugs.map((b, index) => (
                      <tr key={b._id}>
                        <td>{index + 1}</td>
                        <td>{b.project_id?.proj_name || "unknown"}</td>
                        <td>{b.bug_type}</td>
                        <td style={{fontWeight: b.bug_priority === "high" ? "bold" : "normal"}}>{b.bug_priority}</td>
                        <td style={{
                          fontWeight: "bold",
                          color:
                            b.bug_status === "open"
                              ? "red"
                              : b.bug_status === "progress"
                                ? "orange"
                                : b.bug_status === "completed"
                                  ? "green"
                                  : "black",
                        }}>{b.bug_status}</td>
                        <td>{b.bug_title}</td>
                        <td>{b.bug_descr}</td>
                        <td>{b.posted_by}</td>
                        <td>{new Date(b.exp_completed_date).toLocaleDateString()}</td>

                        <td>{b.amount}</td>
                        <td>
                          {b.bug_image && (
                            <img src={`http://localhost:4000${b.bug_image}?t=${Date.now()}`} alt="Bug"
                              style={{ width: "90px", height: "80px", objectFit: "cover", borderRadius: "0" }} />
                          )}

                          <br /><Link className=" btn btn-inverse-primary " style={{ width: "120px", fontSize: "14px", padding: "3px" }} to={`editImage/${b._id}`}>Change image</Link>
                        </td>
                        <td>
                          <Link to={`edit_bugsheet/${b._id}`}>
                            <label className="badge badge-info">Edit</label>
                          </Link><br />
                          <label className="badge badge-danger" onClick={() => handleDelete(b._id)}>Delete</label>
                        </td>
                      </tr>

                    ))}
                  </tbody>


                </table>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Bugsheet