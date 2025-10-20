import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const ChangePassword = () => {
    const [password, setPassword] = useState({
        newpassword: '', conf_password: ''
    })
    const navigate=useNavigate()

    const email = localStorage.getItem("userEmail");
    useEffect(() => {
        if (!email) {
            alert("No email found, please try again");
            window.location.href = "/login";
            return;
        }
    }, [email]);
    const updatePassword = async (e) => {
    e.preventDefault()
    console.log("Form submitted"); // ✅ fired

    console.log("Password state:", password); 
    console.log("Email:", email);

    try {
        if (password.newpassword === password.conf_password) {
            console.log("Passwords match, sending request...");
            const res = await axios.put(
                `http://localhost:4000/api/user/updatePass/${email}`, 
                password
            )
            console.log("Response from server:", res.data);
            alert('password updated')
            navigate('/login')
        }
        else {
            console.log("Passwords DO NOT match");
            alert('passwords entered are different')
        }
    }
   catch (err) {
    console.error("Error updating password:", err.response?.data || err.message);
    alert("Something went wrong");
}

}


    return (
        <div>
            <div className='d-flex justify-content-center align-items-center'>
                <div className="card " style={{ width: "50%", }} >
                    <div className="card-body">
                        <h4 className="card-title text-center">Change Password</h4>
                        <form className="form-sample mt-4" onSubmit={updatePassword}>
                            <div className="form-group row">
                                <label htmlFor="newPassword" className="col-sm-3 col-form-label">New password</label>
                                <div className="col-sm-9">
                                    <input
                                        type="password"
                                        className="form-control"
                                        name="newpassword"
                                        id="newPassword"
                                        placeholder="Enter new password"
                                        value={password.newpassword}
                                        onChange={(e) => setPassword({ ...password, newpassword: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group row">
                                <label htmlFor="confirmPassword" className="col-sm-3 col-form-label">Confirm password</label>
                                <div className="col-sm-9">
                                    <input
                                        type="password"
                                        className="form-control"
                                        name="conf_password"
                                        id="confirmPassword"
                                        placeholder="Confirm new password"
                                        value={password.conf_password}
                                        onChange={(e) => setPassword({ ...password, conf_password: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="text-center mt-4">
                                <button type="submit" className="btn btn-primary">
                                    <i className="mdi mdi-pencil me-2"></i>Save password
                                </button>
                            </div>
                        </form>


                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChangePassword