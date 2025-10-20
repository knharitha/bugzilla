import axios from 'axios';
import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react';


const EmployeeLayout = () => {

  const navigate = useNavigate();


  // const [empName, setEmpName] = useState("");

  const [profile, setProfile] = useState({});
  const email = localStorage.getItem("userEmail");

  useEffect(() => {
    if (!email) {
      alert("No email found, please try again");
      window.location.href = "/login";
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/emp_dash/profile/${email}`);
        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchProfile();
  }, [email]);
  
  return (
    <div>
      <div className="container-scroller">

        <nav className="navbar default-layout-navbar col-lg-12 col-12 p-0 fixed-top d-flex flex-row">
          <div className="text-center navbar-brand-wrapper d-flex align-items-center justify-content-start">
            <Link className="navbar-brand brand-logo" href="index.html"><img src="/admin/assets/images/logo.svg" alt="logo" /></Link>
            <Link className="navbar-brand brand-logo-mini" href="index.html"><img src="/admin/assets/images/logo-mini.svg" alt="logo" /></Link>
          </div>
          <div className="navbar-menu-wrapper d-flex align-items-stretch">
            <button className="navbar-toggler navbar-toggler align-self-center" type="button" data-toggle="minimize">
              <span className="mdi mdi-menu"></span>
            </button>
            <div className="search-field d-none d-md-block">
              <form className="d-flex align-items-center h-100" action="#">
                <div className="input-group">
                  <div className="input-group-prepend bg-transparent">
                    <i className="input-group-text border-0 mdi mdi-magnify"></i>
                  </div>
                  <input type="text" className="form-control bg-transparent border-0" placeholder="Search projects" />
                </div>
              </form>
            </div>
            <ul className="navbar-nav navbar-nav-right">
              <li className="nav-item nav-profile dropdown">
                <Link className="nav-link dropdown-toggle" id="profileDropdown" href="#" data-bs-toggle="dropdown" aria-expanded="false">

                  <div className="nav-profile-text">
                    <p className="mb-1 text-black">{profile.emp_name}</p>
                  </div>
                </Link>
                <div className="dropdown-menu navbar-dropdown" aria-labelledby="profileDropdown">
                  <Link className="dropdown-item" href="#">
                    <i className="mdi mdi-cached me-2 text-success"></i> Activity Log </Link>
                  <div className="dropdown-divider"></div>
                  <Link to='/logout'
                    type="button"
                    className="dropdown-item"
                    style={{ background: "none", border: "none", padding: 2, marginLeft: "15px" }}
                  >
                    <i className="mdi mdi-logout me-2 text-primary"></i> Signout
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link to={`update_pass/${email}`}>
                    <button
                      type="button"
                      className="dropdown-item"

                      style={{ background: "none", border: "none", padding: 5, marginLeft: "15px" }}
                    >
                      <i className="fa fa-key text-primary"></i> Change Password
                    </button>
                  </Link>

                </div>
              </li>
              <li className="nav-item d-none d-lg-block full-screen-link">
                <Link className="nav-link">
                  <i className="mdi mdi-fullscreen" id="fullscreen-button"></i>
                </Link>
              </li>
              <li className="nav-item dropdown">
                <Link className="nav-link count-indicator dropdown-toggle" id="messageDropdown" href="#" data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="fa fa-moon-o"></i>

                </Link>
                {/* <div className="dropdown-menu dropdown-menu-end navbar-dropdown preview-list" aria-labelledby="messageDropdown">
                <h6 className="p-3 mb-0">Messages</h6>
                <div className="dropdown-divider"></div>
                <div className="dropdown-divider"></div>
               
                
              </div> */}
              </li>
              <li className="nav-item dropdown">
                <Link className="nav-link count-indicator dropdown-toggle" id="notificationDropdown" href="#" data-bs-toggle="dropdown">
                  <i className="mdi mdi-bell-outline"></i>
                  <span className="count-symbol bg-danger"></span>
                </Link>
                <div className="dropdown-menu dropdown-menu-end navbar-dropdown preview-list" aria-labelledby="notificationDropdown">
                  <h6 className="p-3 mb-0">Notifications</h6>
                  <div className="dropdown-divider"></div>
                  <Link className="dropdown-item preview-item">
                    <div className="preview-thumbnail">
                      <div className="preview-icon bg-success">
                        <i className="mdi mdi-calendar"></i>
                      </div>
                    </div>
                    <div className="preview-item-content d-flex align-items-start flex-column justify-content-center">
                      <h6 className="preview-subject font-weight-normal mb-1">Event today</h6>
                      <p className="text-gray ellipsis mb-0"> Just a reminder that you have an event today </p>
                    </div>
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link className="dropdown-item preview-item">
                    <div className="preview-thumbnail">
                      <div className="preview-icon bg-warning">
                        <i className="mdi mdi-cog"></i>
                      </div>
                    </div>
                    <div className="preview-item-content d-flex align-items-start flex-column justify-content-center">
                      <h6 className="preview-subject font-weight-normal mb-1">Settings</h6>
                      <p className="text-gray ellipsis mb-0"> Update dashboard </p>
                    </div>
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link className="dropdown-item preview-item">
                    <div className="preview-thumbnail">
                      <div className="preview-icon bg-info">
                        <i className="mdi mdi-link-variant"></i>
                      </div>
                    </div>
                    <div className="preview-item-content d-flex align-items-start flex-column justify-content-center">
                      <h6 className="preview-subject font-weight-normal mb-1">Launch Admin</h6>
                      <p className="text-gray ellipsis mb-0"> New admin wow! </p>
                    </div>
                  </Link>
                  <div className="dropdown-divider"></div>
                  <h6 className="p-3 mb-0 text-center">See all notifications</h6>
                </div>
              </li>
              <li className="nav-item nav-logout d-none d-lg-block">
                <Link className="nav-link" href="#">
                  <i className="mdi mdi-power"></i>
                </Link>
              </li>
              <li className="nav-item nav-settings d-none d-lg-block">
                <Link className="nav-link">
                  <i className="mdi mdi-format-line-spacing"></i>
                </Link>
              </li>
            </ul>
            <button className="navbar-toggler navbar-toggler-right d-lg-none align-self-center" type="button" data-toggle="offcanvas">
              <span className="mdi mdi-menu"></span>
            </button>
          </div>
        </nav>
        <div className="container-fluid page-body-wrapper">

          <nav className="sidebar sidebar-offcanvas" id="sidebar">
            <ul className="nav">
              {/* <li className="nav-item nav-profile">
              <Link href="#" className="nav-link">
                <div className="nav-profile-image">
                  <img src="/admin/assets/images/faces/face1.jpg" alt="profile" />
                  <span className="login-status online"></span>
                </div>
                <div className="nav-profile-text d-flex flex-column">
                  <span className="font-weight-bold mb-2">David Grey. H</span>
                  <span className="text-secondary text-small">Project Manager</span>
                </div>
                <i className="mdi mdi-bookmark-check text-success nav-profile-badge"></i>
              </Link>
            </li> */}
              <li className="nav-item">
                <Link to="/employee" className="nav-link">
                  <span className="menu-title">Dashboard</span>
                  <i className="mdi mdi-home menu-icon"></i>
                </Link>

              </li>
              <li className="nav-item">
                <Link className="nav-link" to="profile" >
                  <span className="menu-title">Profile</span>
                  <i className="mdi mdi-account-tie menu-icon"></i>
                </Link>
              </li>
              <li class="nav-item">
                <a class="nav-link" data-bs-toggle="collapse" href="#ui-basic" aria-expanded="false" aria-controls="ui-basic">
                  <span class="menu-title">Task</span>
                  <i class="menu-arrow"></i>
                  <i class="mdi mdi-crosshairs-gps menu-icon"></i>
                </a>
                <div class="collapse" id="ui-basic">
                  <ul class="nav flex-column sub-menu">
                    <li class="nav-item">
                      <Link className="nav-link" to="new_task" >New task</Link>


                    </li>
                    <li class="nav-item">
                      <Link class="nav-link" to='running_task'>running task</Link>
                    </li>
                    <li class="nav-item">
                      <Link class="nav-link" to='completed_task'>completed task</Link>
                    </li>
                  </ul>
                </div>
              </li>
               <li className="nav-item">
                <Link className="nav-link" to="bug_report" >
                  <span className="menu-title">Bug Report</span>
                  <i className="mdi mdi-account-tie menu-icon"></i>
                </Link>
              </li>

            </ul>
          </nav>
          {/* <div classNameName='container-fluid page-body-wrapper'>
        <main classNameName='main-panel'>
            <Outlet/>
        </main>
    </div> */}
          <div className="main-panel d-flex flex-column" style={{ minHeight: '100vh' }}>
            <div className="content-wrapper flex-grow-1">
              <Outlet />
            </div>



            <footer className="footer">
              <div className="d-sm-flex justify-content-center justify-content-sm-between">
                <span className="text-muted text-center text-sm-left d-block d-sm-inline-block">
                  Copyright © 2023 <Link href="https://www.bootstrapdash.com/" target="_blank" rel="noreferrer">BootstrapDash</Link>. All rights reserved.
                </span>
                <span className="float-none float-sm-right d-block mt-1 mt-sm-0 text-center">
                  Hand-crafted & made with <i className="mdi mdi-heart text-danger"></i>
                </span>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeLayout