import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const ChangeStatus = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [task, setTask] = useState({
        task_title: "",
        task_start_date: "",
        task_end_date: "",
        task_status: "",
    });

    // ✅ Fetch task details
    useEffect(() => {
        axios
            .get(`http://localhost:4000/api/emp_dash/getTask/${id}`)
            .then((res) => setTask(res.data))
            .catch((err) => console.error("Error fetching task:", err));
    }, [id]);

    // ✅ Update task status in state
    const handleChange = (e) => {
        setTask({ ...task, [e.target.name]: e.target.value });
    };

    // ✅ Submit update
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await axios.put(
                `http://localhost:4000/api/emp_dash/update_status/${id}`,
                { task_status: task.task_status } // send only status
            );
            alert('status updated')
            if (task.task_status === 'progress') {
                navigate('/employee/running_task'); // go back after update
            }
            else if (task.task_status === 'completed') {
                navigate('/employee/completed_task')
            }
            navigate(-1);
        } catch (err) {
            console.error("Error updating status:", err);
        }
    };

    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Task Assigned</h2>
            </div>
            <div className="col-md-6 grid-margin stretch-card">
                <div className="card">
                    <div className="card-body">
                        <h4 className="card-title">Update status</h4>

                        {/* ✅ Attach handleUpdate */}
                        <form className="forms-sample mt-5" onSubmit={handleUpdate}>
                            <div className="form-group">
                                <label>Task title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={task.task_title}
                                    readOnly
                                />
                            </div>
                            <div className="form-group">
                                <label>Start Date</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={task.task_start_date ? new Date(task.task_start_date).toLocaleDateString("en-GB"):""}
                                    readOnly
                                />
                            </div>
                            <div className="form-group">
                                <label>End Date</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={
                                        task.task_end_date
                                            ? new Date(task.task_end_date).toLocaleDateString("en-GB") // dd/mm/yyyy
                                            : ""
                                    }
                                    readOnly
                                />
                            </div>

                            <div className="form-group">
                                <label>Task status</label>
                                <select
                                    className="form-select"
                                    name="task_status"
                                    value={task.task_status}
                                    onChange={handleChange} // ✅ fix
                                >
                                    <option value="" >--select status--</option>

                                    <option value="open">Open</option>
                                    <option value="progress">Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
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
    );
};

export default ChangeStatus;
