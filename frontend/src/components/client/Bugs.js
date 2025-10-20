import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const Bugs = () => {
  const [bugs, setBugs] = useState([]);
  const email = localStorage.getItem("userEmail");

  const fetchBugs = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4000/api/client_dash/get_bugs/${email}`
      );
      setBugs(res.data);
    } catch (error) {
      console.error("could not fetch data", error);
      alert("could not get bug details");
    }
  };
  useEffect(() => {
    fetchBugs();
  }, [email]);

  const handleDelete=async(id)=>{
    await axios.delete(`http://localhost:4000/api/client_dash/delete_bug/${id}`)
    alert('deleted successfully')
    fetchBugs();
  }
  return (
    <div>
      <div className="page-header">
        <h2 className="page-title"> Bugsheet </h2>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="#">Client</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Bugsheet
            </li>
          </ol>
        </nav>
      </div>
      <div className="row">
        <div className="col-md-12 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="card-title mb-0">View Bugsheet</h4>
                <Link
                  to="add_bugs"
                  className="btn btn-gradient-warning btn-fw"
                  style={{ marginLeft: "1rem" }}
                >
                  Add Bugsheet
                </Link>
              </div>
              <p className="card-description"></p>
              <div class="table-container" style={{ overflowX: "auto" }}>
                <table
                  className="table "
                  style={{ width: "100%", borderCollapse: "collapse" }}
                >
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
                      <th>
                        expected <br />
                        Completed date
                      </th>
                      <th>Amount</th>
                      <th> Error image </th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bugs.map((b, index) => (
                      <tr key={b._id}>
                        <td>{index + 1}</td>
                        <td>{b.project_id?.proj_name}</td>
                        <td>{b.bug_type}</td>
                        <td>{b.bug_priority}</td>
                        <td>{b.bug_status}</td>
                        <td>{b.bug_title}</td>
                        <td>{b.bug_descr}</td>
                        <td>{b.posted_by}</td>
                        <td>
                          {new Date(b.exp_completed_date).toLocaleDateString()}
                        </td>

                        <td>{b.amount}</td>
                        <td>
                          {b.bug_image && (
                            <img
                              src={`http://localhost:4000${b.bug_image}`}
                              alt="Bug"
                              style={{
                                width: "100px",
                                height: "100px",
                                objectFit: "cover",
                                borderRadius: "0",
                              }}
                            />
                          )}

                          <br />
                          <Link
                            className=" btn btn-inverse-primary "
                            style={{
                              width: "120px",
                              fontSize: "14px",
                              padding: "3px",
                            }}
                            to={`editImage/${b._id}`}
                          >
                            Change image
                          </Link>
                        </td>
                        <td>
                          <Link to={`edit_bugs/${b._id}`}>
                            <label className="badge badge-info">Edit</label>
                          </Link>
                          <br />
                          <label className="badge badge-danger" onClick={() => handleDelete(b._id)}>
                            Delete
                          </label>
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
  );
};

export default Bugs;
