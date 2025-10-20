import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom'

const AdminLayout = () => {
  const navigate = useNavigate();
    const email = localStorage.getItem("userEmail");
  
    const handleSignOut = () => {
      // Remove any stored login/session info in browser
      localStorage.removeItem("token");
      sessionStorage.clear();
  
      // Redirect to home page
      navigate("/");
    };
    const[profile,setProfile]=useState([])
  useEffect(()=>{
  const fetchProfile = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/user/userProfile/${email}`);
        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchProfile();
  }, [email])
  return (
    
    <div className="container-scroller">

      <nav className="navbar default-layout-navbar col-lg-12 col-12 p-0 fixed-top d-flex flex-row">
        <div className="text-center navbar-brand-wrapper d-flex align-items-center justify-content-start">
          <a className="navbar-brand brand-logo" href=""><img src="/home/assets/images/bugzilla.png" alt="logo" style={{height:'100px'}} /></a>
          <a className="navbar-brand brand-logo-mini" href=""><img src="/admin/assets/images/logo-mini.svg" alt="logo" /></a>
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
                <input type="text" className="form-control bg-transparent border-0" placeholder="Search projects"/>
              </div>
            </form>
          </div>
          <ul className="navbar-nav navbar-nav-right">
            <li className="nav-item nav-profile dropdown">
              <a className="nav-link dropdown-toggle" id="profileDropdown" href="#" data-bs-toggle="dropdown" aria-expanded="false">
                
                <div className="nav-profile-text">
                  <p className="mb-1 text-black">{profile.email_id}</p>
                </div>
              </a>
              <div className="dropdown-menu navbar-dropdown" aria-labelledby="profileDropdown">
                <a className="dropdown-item" href="#">
                  <i className="mdi mdi-cached me-2 text-success"></i> Activity Log </a>
                <div className="dropdown-divider"></div>
                <Link to='/logout'
                    type="button"
                    className="dropdown-item"
                    style={{ background: "none", border: "none", padding: 5, marginLeft:"15px" }}
                  >
                    <i className="mdi mdi-logout me-2 text-primary"></i> Signout
                  </Link>
                  <div className="dropdown-divider"></div>
                  <Link to={`change_password/${email}`}>
                <button
                    type="button"
                    className="dropdown-item"
                  
                    style={{ background: "none", border: "none", padding: 5, marginLeft:"15px" }}
                  >
                    <i className="fa fa-key text-primary"></i> Change Password
                  </button>
                  </Link>

              </div>
            </li>
            <li className="nav-item d-none d-lg-block full-screen-link">
              <a className="nav-link">
                <i className="mdi mdi-fullscreen" id="fullscreen-button"></i>
              </a>
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link count-indicator dropdown-toggle" id="messageDropdown" href="#" data-bs-toggle="dropdown" aria-expanded="false">
                <i className="fa fa-moon-o"></i>
                
              </a>
              {/* <div className="dropdown-menu dropdown-menu-end navbar-dropdown preview-list" aria-labelledby="messageDropdown">
                <h6 className="p-3 mb-0">Messages</h6>
                <div className="dropdown-divider"></div>
                <div className="dropdown-divider"></div>
               
                
              </div> */}
            </li>
            <li className="nav-item dropdown">
              <a className="nav-link count-indicator dropdown-toggle" id="notificationDropdown" href="#" data-bs-toggle="dropdown">
                <i className="mdi mdi-bell-outline"></i>
                <span className="count-symbol bg-danger"></span>
              </a>
              <div className="dropdown-menu dropdown-menu-end navbar-dropdown preview-list" aria-labelledby="notificationDropdown">
                <h6 className="p-3 mb-0">Notifications</h6>
                <div className="dropdown-divider"></div>
                <a className="dropdown-item preview-item">
                  <div className="preview-thumbnail">
                    <div className="preview-icon bg-success">
                      <i className="mdi mdi-calendar"></i>
                    </div>
                  </div>
                  <div className="preview-item-content d-flex align-items-start flex-column justify-content-center">
                    <h6 className="preview-subject font-weight-normal mb-1">Event today</h6>
                    <p className="text-gray ellipsis mb-0"> Just a reminder that you have an event today </p>
                  </div>
                </a>
                <div className="dropdown-divider"></div>
                <a className="dropdown-item preview-item">
                  <div className="preview-thumbnail">
                    <div className="preview-icon bg-warning">
                      <i className="mdi mdi-cog"></i>
                    </div>
                  </div>
                  <div className="preview-item-content d-flex align-items-start flex-column justify-content-center">
                    <h6 className="preview-subject font-weight-normal mb-1">Settings</h6>
                    <p className="text-gray ellipsis mb-0"> Update dashboard </p>
                  </div>
                </a>
                <div className="dropdown-divider"></div>
                <a className="dropdown-item preview-item">
                  <div className="preview-thumbnail">
                    <div className="preview-icon bg-info">
                      <i className="mdi mdi-link-variant"></i>
                    </div>
                  </div>
                  <div className="preview-item-content d-flex align-items-start flex-column justify-content-center">
                    <h6 className="preview-subject font-weight-normal mb-1">Launch Admin</h6>
                    <p className="text-gray ellipsis mb-0"> New admin wow! </p>
                  </div>
                </a>
                <div className="dropdown-divider"></div>
                <h6 className="p-3 mb-0 text-center">See all notifications</h6>
              </div>
            </li>
            <li className="nav-item nav-logout d-none d-lg-block">
              <a className="nav-link" href="#">
                <i className="mdi mdi-power"></i>
              </a>
            </li>
            <li className="nav-item nav-settings d-none d-lg-block">
              <a className="nav-link" href="#">
                <i className="mdi mdi-format-line-spacing"></i>
              </a>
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
           
            <li className="nav-item">
              <Link to="/admin"className="nav-link">
                <span className="menu-title">Dashboard</span>
                <i className="mdi mdi-home menu-icon"></i>
              </Link>
              
            </li>
            <li className="nav-item">
                <Link to="employee" className="nav-link" href="index.html">
                <span className="menu-title">Employee</span>
                <i className="mdi mdi-account-tie menu-icon"></i>
              </Link>
            </li>
            
            
            <li className="nav-item">
              <Link to="client" className="nav-link" >
                <span className="menu-title">Client</span>
                <i className="fa fa-address-card menu-icon"></i>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="project" className="nav-link" >
                <span className="menu-title">Project</span>
                <i className="fa fa-folder menu-icon"></i>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="bugsheet" className="nav-link">
                <span className="menu-title">Bugsheet</span>
                <i className="fa fa-file-code-o menu-icon"></i>
              </Link>
              
            </li>
            <li className="nav-item">
              <Link className="nav-link" to='bugschedule'>
                <span className="menu-title">Bug schedule</span>
                <i className="fa fa-clock-o menu-icon"></i>
              </Link>
              
            </li>
            <li className="nav-item">
              <Link to='task'className="nav-link" >
                <span className="menu-title">Tasks</span>
                <i className="fa fa-tasks menu-icon"></i>
              </Link>
              
            </li>
            <li className="nav-item">
              <Link to='bugReport_view' className="nav-link" >
                <span className="menu-title">Bug report</span>
                <i className="fa fa-file menu-icon"></i>
              </Link>
              
            </li>
            <li className="nav-item">
              <Link to='completed_bug' className="nav-link" >
                <span className="menu-title">Completed bugs</span>
                <i className="fa fa-bug menu-icon"></i>
              </Link>
              
            </li>
             <li className="nav-item">
              <Link to='payment_details' className="nav-link" >
                <span className="menu-title">Completed Payments</span>
                <i className="fa-solid fa-money-bill-wave  menu-icon"></i>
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
                Copyright © 2023 <a href="https://www.bootstrapdash.com/" target="_blank" rel="noreferrer">BootstrapDash</a>. All rights reserved.
              </span>
              <span className="float-none float-sm-right d-block mt-1 mt-sm-0 text-center">
                Hand-crafted & made with <i className="mdi mdi-heart text-danger"></i>
              </span>
            </div>
          </footer>
        </div>
      </div>
    </div>
    
  )
}

export default AdminLayout