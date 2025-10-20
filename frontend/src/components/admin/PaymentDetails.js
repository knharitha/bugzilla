import axios from 'axios'
import React, { useEffect, useState } from 'react'

const PaymentDetails = () => {
    const[payment,setPayment]=useState([])
    useEffect(()=>{
        const fetchPayments=async()=>{
        const res=await axios.get('http://localhost:4000/api/payment/paymentDetails')
            console.log(res.data); // check structure
        setPayment(res.data)
        }
        fetchPayments()
        
    },[])
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Completed Payments </h2>
            </div>
            <div className="col-md-12 grid-margin stretch-card">
                <div className="card">
                    <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h4 className="card-title mb-0">Details of completed payments</h4>
                        </div>
                        <div className='table-responsive'>
                            <table className="table ">
                                <thead>
                                    <tr>
                                        <th>SL.NO</th>
                                        <th>Client name</th>
                                        <th>Bug title</th>
                                        <th>Project title</th>
                                        <th>Payment date</th>
                                        <th>Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payment.map((p,index)=>(
                                        <tr key={p._id}>
                                            <td>{index + 1}</td>
                                            <td>{p.bug_id?.project_id?.client_id?.cl_name || "N/A"}</td>
                                            <td>{p.bug_id?.project_id?.proj_name}</td>
                                            <td>{p.bug_id?.bug_title}</td>
                                            <td>{new Date(p.pay_date).toLocaleDateString("en-GB")}</td>
                                            <td>{p.amount}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default PaymentDetails