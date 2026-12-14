import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'
const PlaceOrder = () => {
const {getTotalCartAmount, placeOrder, token} =useContext(StoreContext)
const navigate = useNavigate()
const [error, setError] = useState("")
const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const address = {
      firstName: form.get("firstName"),
      lastName: form.get("lastName"),
      email: form.get("email"),
      street: form.get("street"),
      city: form.get("city"),
      state: form.get("state"),
      zipCode: form.get("zipCode"),
      country: form.get("country"),
      phone: form.get("phone"),
    };

    try {
      await placeOrder(address);
      navigate("/");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form className='place-order' onSubmit={handleSubmit}>
       <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-field">
          <input name="firstName" type="text" placeholder='first name' required />
          <input name="lastName" type="text" placeholder="last Name" required />
        </div>
        <input name="email" type="email" placeholder='Email address' required />
        <input name="street" type="text" placeholder='Street' required />
         <div className="multi-field">
          <input name="city" type="text" placeholder='city' required />
          <input name="state" type="text" placeholder="State" required />
        </div>
         <div className="multi-field">
          <input name="zipCode" type="text" placeholder='Zip code' required />
          <input name="country" type="text" placeholder="Country" required />
        </div>
        <input name="phone" type="text" placeholder='Phone' required />

       </div>
       <div className="place-order-right">

           <div className="cart-total">
        <h2>Cart Totals</h2>
        <div>
           <div className="cart-total-details">
            <p className="">Subtotal</p>
            <p className="">${getTotalCartAmount()}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivery fee</p>
            <p>${getTotalCartAmount() === 0?0:2}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <b>Total</b>
            <b>{getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
          </div>
        </div>
          {error && <p className="order-error">{error}</p>}
          <button disabled={!token || loading || getTotalCartAmount() === 0}>
            {loading ? "Placing order..." : "Place order"}
          </button>
      </div>
       </div>
      </form>
    </div>
  )
}

export default PlaceOrder
