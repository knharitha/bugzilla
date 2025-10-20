import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const BugChangeImage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState(null);

  // Fetch current image when component loads
  useEffect(() => {
    const fetchCurrentImage = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/api/bugsheet/changeImg/${id}`);
        setCurrentImage(response.data.bug_image); // assuming response contains 'bug_image'
      } catch (err) {
        console.error('Error fetching current image', err);
      }
    };
    fetchCurrentImage();
  }, [id]);

  const handleChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      alert('Please select an image');
      return;
    }
    const formData = new FormData();
    formData.append('bug_image', image);
    try {
      await axios.put(`http://localhost:4000/api/bugsheet/updateImg/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Image updated successfully');
      navigate('/admin/bugsheet', { state: { refreshed: true } });
    } catch (err) {
      console.error('Cannot update image', err);
      alert('Cannot update image');
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="card-title mb-4">Change Bug Image</h4>
          <div className="row">
            {/* Left Column: Current Image Preview */}
            <div className="col-md-6 text-center">
              {currentImage ? (
                <div>
                  <h6>Current Image:</h6>
                  <img
                    src={`http://localhost:4000${currentImage}`}
                    alt="Bug Preview"
                    className="img-fluid rounded border"
                    style={{ maxHeight: '300px' }}
                  />
                </div>
              ) : (
                <p>No current image available.</p>
              )}
            </div>

            {/* Right Column: Upload Form */}
            <div className="col-md-6">
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="form-group mt-3">
                  <label htmlFor="bugImage">Upload New Image</label>
                  <input
                    type="file"
                    id="bugImage"
                    name="bug_image"
                    accept="image/*"
                    className="form-control"
                    onChange={handleChange}
                  />
                </div>
                <div className="mt-4">
                  <button type="submit" className="btn btn-gradient-success me-2">
                    Submit
                  </button>
                  <button
                    type="button"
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
      </div>
    </div>
  );
};

export default BugChangeImage;
