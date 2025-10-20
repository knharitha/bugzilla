import axios from "axios";
import React, { use, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProfileEdit = () => {
  const [profile, setProfile] = useState({
     cl_name:'',cl_addr:'',cl_phone:''
  });
  const email = localStorage.getItem("userEmail");
  const navigate=useNavigate();

  useEffect(() => {
    if (!email) {
      alert("No email found, please try again");
      window.location.href = "/login";
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/client_dash/profile/${email}`
        );
        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchProfile();
  }, [email]);

  const profileUpdate=async(e)=>{
    e.preventDefault();
    try{
        await axios.put(`http://localhost:4000/api/client_dash/edit_profile/${email}`,profile)
        alert('update successful')
        navigate('/client/profile')
    }
    catch(err){
        console.error("error while updating",err)
    }
  }
  return (
    <div className="d-flex justify-content-center align-items-center">
      <div className="card " style={{ width: "70%" }}>
        <div className="card-body">
          <h4 className="card-title text-center">Edit profile</h4>
          <form className="form-sample" onSubmit={profileUpdate}>
            <div className="form-group row">
              <label htmlFor="clientName"  className="col-sm-3 col-form-label">Name </label>
              <div className="col-sm-9">
                <input type="text" className="form-control" id="clientName" value={profile.cl_name} name="cl_name"
                onChange={(e)=>setProfile({...profile,cl_name:(e.target.value)})}/>
              </div>
            </div>
            <div className="form-group row">
              <label htmlFor="clientName"  className="col-sm-3 col-form-label">Address </label>
              <div className="col-sm-9">
                <textarea className="form-control" rows="3"  value={profile.cl_addr || ""} name="cl_addr"
                onChange={(e)=>setProfile({...profile,cl_addr:(e.target.value)})}></textarea>
              </div>
            </div>
            <div className="form-group row">
              <label htmlFor="clientphone"  className="col-sm-3 col-form-label">Phone number </label>
              <div className="col-sm-9">
                <input type="number" className="form-control" id="clientphone" value={profile.cl_phone}
                name="cl_phone"
                onChange={(e)=>setProfile({...profile,cl_phone:(e.target.value)})}/>
              </div>
            </div>
            <button type="submit" className="btn btn-gradient-primary me-2">Submit</button>
            <button className="btn btn-light">Cancel</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;
