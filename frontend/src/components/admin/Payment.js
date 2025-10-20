import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'


const Payment = () => {
    const { bugId } = useParams();   
   const navigate = useNavigate();
  const [form, setForm] = useState({
    card_no: "",
    exp_month: "",
    exp_year: "",
    cvv: "",
    amount:''
  });
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

useEffect(() => {
  const fetchAmount = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/api/payment/getBug/${bugId}`);
      setAmount(res.data.amount);
      console.log(res.data.amount)
      setForm((prev) => ({ ...prev, amount: res.data.amount }));
    } catch (err) {
      console.error("Error fetching amount", err);
    }
  };
  if (bugId) fetchAmount();
}, [bugId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
  const res = await axios.post("http://localhost:4000/api/payment/pay", {
  card_no: form.card_no,
  exp_month: form.exp_month,
  exp_year: form.exp_year,
  cvv: form.cvv,
  amount: form.amount,   
  bugId
});
    setMessage(res.data.message);


      if (res.data.message.includes("successfully")) {
          
      }
setTimeout(() => navigate(-1), 1000);  
setForm({
    card_no: "",
    exp_month: "",
    exp_year: "",
    cvv: ""
})
  } catch (err) {
    setMessage(err.response?.data?.message || "Payment failed");
  }
};


    return (
        <div>
            <style>{`
        .custom-card {
          width: 60%;
          border: 2px solid #aed3ebff;
          border-radius: 10px;
          padding: 20px;
        }
          input[type="text"],input[type="number"]{
          border: 1px solid #aed3ebff;
          
          }
          input-group-text {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 0.75rem;
    height: 100%;
  }
  .input-group-text i {
    font-size: 1rem;
  }
      `}</style>
            <div className="page-header">
                <h2 className="page-title"> Pay Now </h2>
            </div>
            <div className='d-flex justify-content-center align-items-center'>
                <div className='card custom-card' style={{ width: "60%", border: "2px soild #aed3ebff" }}>
                    <div className='card-body'>
                        <h4 className="card-title text-center">Card details</h4>
                        <form className="form-sample mt-4" onSubmit={handleSubmit}>
                            <div className="form-group row">
                                <label htmlFor="cardno" className="col-sm-3 col-form-label">Card Number</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" name="card_no" id="cardno" placeholder="Enter new card number" 
                                    onChange={handleChange} value={form.card_no}/>
                                </div>
                            </div>
                            <div className="form-group row">
                                <label htmlFor="expirymonth" className="col-sm-3 col-form-label">Expiry month</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" name="exp_month" id="expirymonth" placeholder="enter card expiry month" 
                                    onChange={handleChange} value={form.exp_month}/>
                                </div>
                            </div>
                            <div className="form-group row">
                                <label htmlFor="expiryyear" className="col-sm-3 col-form-label">Expiry year</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" name="exp_year" id="expiryyear" placeholder="enter card expiry year"
                                    onChange={handleChange} value={form.exp_year} />
                                </div>
                            </div>
                            <div className="form-group row">
                                <label htmlFor="cvv" className="col-sm-3 col-form-label">CVV</label>
                                <div className="col-sm-9">
                                    <input type="text" className="form-control" name="cvv" id="cvv" placeholder="enter cvv number" onChange={handleChange} value={form.cvv} />
                                </div>
                            </div>
                            <div className="form-group row">
                                <label htmlFor="amount" className="col-sm-3 col-form-label">Amount</label>
                                <div className="col-sm-9">
                                    <input type="number" className="form-control" name="amount" id="amount" placeholder="enter amount"
                                     onChange={handleChange} value={form.amount}/>
                                </div>
                            </div>

                            <div className="text-center mt-4">
                                <button className="btn btn-success me-2">Submit</button>
                                <button className="btn btn-light">Cancel</button>
                            </div>
                        </form>
                        {message && <p className='mt-2'>{message}</p>}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Payment