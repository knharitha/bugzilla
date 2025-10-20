import axios from 'axios'
import React, {  useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const EmpProfile = () => {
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
    <div className='d-flex justify-content-center align-items-center'>
      <div className="card " style={{width:"70%",}} >
        <div className="card-body">
          <h4 className="card-title text-center">My profile</h4>
          <div className="mb-3">
        <strong>Name:</strong> {profile.emp_name}
      </div>
      <div className="mb-3">
        <strong>Address:</strong> {profile.emp_address}
      </div>
      <div className="mb-3">
        <strong>Phone Number:</strong> {profile.emp_phone}
      </div>
      <div className="mb-3">
        <strong>Email ID:</strong> {profile.email_id}
      </div>

      <div className="text-center mt-4">
        <Link to={`edit_profile/:${profile.email_id}`}>
        <button className="btn btn-primary">
          <i className="mdi mdi-pencil me-2"></i>Edit
        </button>
        </Link>
      </div>
        </div>
      </div>
    </div>
  )
}

export default EmpProfile