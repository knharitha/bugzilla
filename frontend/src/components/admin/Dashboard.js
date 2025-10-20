import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
const Dashboard = () => {
  const [stats, setStats] = useState({
    client: 0,
    project: 0,
    bug: 0,
    newbug: 0

  });

  useEffect(() => {
    axios.get('http://localhost:4000/api/clients/count')
      .then(response => setStats(response.data))
      .catch(error => console.error("Error fetching dashboard stats:", error));
    fetchBugs()
  }, []);
  const [bugs, setBugs] = useState([])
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


  return (
    <div>

      <div className="page-header">
        <h3 className="page-title">
          <span className="page-title-icon bg-gradient-primary text-white me-2">
            <i className="mdi mdi-home"></i>
          </span> Dashboard
        </h3>
        <nav aria-label="breadcrumb">
          <ul className="breadcrumb">
            <li className="breadcrumb-item active" aria-current="page">
              <span></span>Overview <i className="mdi mdi-alert-circle-outline icon-sm text-primary align-middle"></i>
            </li>
          </ul>
        </nav>
      </div>
      <div className="row">
        <div className="col-md-3 stretch-card grid-margin">
          <div className="card bg-gradient-danger card-img-holder text-white">
            <div className="card-body">
              <img src="/admin/assets/images/dashboard/circle.svg" className="card-img-absolute" alt="circle-image" />
              <h4 className="font-weight-normal mb-3">Total projects <i className="mdi mdi-chart-line mdi-24px float-end"></i>
              </h4>
              <h3 className="mb-5">{stats.project}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3 stretch-card grid-margin">
          <div className="card bg-gradient-info card-img-holder text-white">
            <div className="card-body">
              <img src="/admin/assets/images/dashboard/circle.svg" className="card-img-absolute" alt="circle-image" />
              <h4 className="font-weight-normal mb-3">New Bugs <i className="mdi mdi-bookmark-outline mdi-24px float-end"></i>
              </h4>
              <h2 className="mb-5">{stats.newbug}</h2>

            </div>
          </div>
        </div>
        <div className="col-md-3 stretch-card grid-margin">
          <div className="card bg-gradient-success card-img-holder text-white">
            <div className="card-body">
              <img src="/admin/assets/images/dashboard/circle.svg" className="card-img-absolute" alt="circle-image" />
              <h4 className="font-weight-normal mb-3">Total Clients <i className="mdi mdi-diamond mdi-24px float-end"></i>
              </h4>
              <h2 className="mb-5">{stats.client}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3 stretch-card grid-margin">
          <div className="card bg-gradient-warning card-img-holder text-white">
            <div className="card-body">
              <h4 className="font-weight-normal mb-3">Total completed task <i className="mdi mdi-diamond mdi-24px float-end"></i>
              </h4>
              <h2 className="mb-5">{stats.bug}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12 grid-margin">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Recent Tickets</h4>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th> user </th>
                      <th> Title </th>
                      <th> Status </th>
                      <th> post date </th>
                      <th> project  </th>
                    </tr>
                  </thead>
                  <tbody>
                    {bugs.map((b) => (
                      <tr key={b._id}>
                        <td>{b.posted_by}</td>
                        <td>{b.bug_title}</td>
                        <td>
                          {b.bug_status === "open" && (
                            <span className="badge badge-gradient-info">OPEN</span>
                          )}
                          {b.bug_status === "progress" && (
                            <span className="badge badge-gradient-warning">PROGRESS</span>
                          )}
                          {b.bug_status === "completed" && (
                            <span className="badge badge-gradient-success">DONE</span>
                          )}
                        </td>                              <td>{new Date(b.log_date).toLocaleDateString("en-GB")}</td>
                        <td>{b.project_id?.proj_name}</td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* <!-- content-wrapper ends --> */}
        {/* <!-- partial:partials/_footer.html --> */}

        {/* <!-- partial --> */}
      </div>
    </div>
  )
}

export default Dashboard