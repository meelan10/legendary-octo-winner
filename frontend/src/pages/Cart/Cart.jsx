import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom';
const Cart = () => {
 const { food_list, cartItems, getTotalCartAmount, removeFromCart } = useContext(StoreContext);
  const navigate = useNavigate();
  return (
    <div className='cart'> 
    <div className="cart-items">
      <div className="cart-items-title">
       <p>Items</p>
       <p>Title</p>
       <p>Price</p>
       <p>Quantities</p>
       <p>Total</p>
       <p>Remove</p>
      </div>
      <br />
      <hr />
      {food_list.map((item)=> {
        if(cartItems[item._id]>0)
        {
          return (
          <div key={item._id}>
            <div className="cart-items-item cart-items-item">
             <img src={item.image} alt="" />
             <p>{item.name}</p>
             <p>${item.price}</p>
             <p>{cartItems[item._id]}</p>
             <p>${item.price * cartItems[item._id]}</p>
             <p onClick={()=>removeFromCart(item._id)} className='cross'>x</p>

            </div>
            
           <hr />
           </div>
          )
        }
      })}
      
    </div>
    <div className="cart-bottom">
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
          <button disabled={getTotalCartAmount() === 0} onClick={()=>navigate('/order')}>Proceed to Checkout</button>
      </div>
      <div className="cart-promocode">
        <div>
          <p>If you have a promo code, Enter it here</p>
          <div cart-promocode-input>
        <input type='text' placeholder='promo code' />
        <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
    </div>

  )
}

export default Cart;
