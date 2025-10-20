import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const ChangeImage = () => {
  const { id } = useParams(); // this is TASK ID coming from URL
  const navigate = useNavigate();

  const [bugId, setBugId] = useState(null);   // BUG ID
  const [bugImage, setBugImage] = useState(""); // current image
  const [file, setFile] = useState(null);

  // Fetch bug via Task
  useEffect(() => {
  const fetchBug = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/emp_dash/changeImage/${id}`);
      if (!res.data?._id) {
        alert("No bug linked to this task");
        return;
      }
      setBugId(res.data._id);
      setBugImage(res.data.bug_image);
    } catch (err) {
      console.error("Error fetching bug:", err);
    }
  };
  fetchBug();
}, [id]);


  const handleChange = (e) => {
    setFile(e.target.files[0]);
  };
const handleSubmit=async(e)=>{
    e.preventDefault()
    if(!file){
        alert("please select an image")
    }
    const formData=new FormData()
    formData.append("bug_image",file)
    try{
        await axios.put(`http://localhost:4000/api/emp_dash/updateImg/${bugId}`,
            formData,{headers:{"Content-Type": "multipart/form-data"}}
        )
          alert("image updated succefully")
  navigate('/employee/running_task', { state: { refreshed: true } });
    }
    catch(err){
         console.error('cannot update image',err)
        alert('cannot update image')
    }
}

  return (
    <div className="container mt-3">
      <div className="card">
        <div className="card-body">
          <h4 className="card-title">Change Image</h4>

          {bugImage && (
            <div className="mb-3">
              <p>Current Image:</p>
              <img
                src={`http://localhost:4000${bugImage}`}
                alt="Bug"
                style={{ width: "150px", borderRadius: "8px" }}
              />
            </div>
          )}

          <form
            className="form-sample mt-4"
            onSubmit={handleSubmit}
            encType="multipart/form-data"
          >
            <div className="form-group">
              <label>Upload New Image</label>
              <div className="input-group-append">
                <div className="input-group-text">
                  <input
                    type="file"
                    name="bug_image"
                    accept="image/*"
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <button type="submit" className="btn btn-gradient-success me-2">
                Submit
              </button>
              <button
                type="reset"
                className="btn btn-light"
                onClick={() => navigate(-1)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangeImage;
