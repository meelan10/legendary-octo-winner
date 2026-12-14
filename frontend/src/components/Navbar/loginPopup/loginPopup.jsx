import React, { useContext, useState } from 'react'
import './loginPopup.css'
import { assets } from '../../../assets/assets'
import { StoreContext } from '../../../context/StoreContext'

const LoginPopup = ({setShowLogin}) => {
const [currState, setCurrState] = useState("Login")
const [error, setError] = useState("")
const [loading, setLoading] = useState(false)
const { login, register } = useContext(StoreContext)

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const email = form.get("email");
    const password = form.get("password");

    try {
      if (currState === "Sign Up") {
        await register(form.get("name"), email, password);
      } else {
        await login(email, password);
      }
      setShowLogin(false);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='login-popup'>
    <form className="login-popup-container" onSubmit={handleSubmit}>
      <div className="login-popup-title">
        <h2>{currState}</h2>
        <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt='' />
      </div>
      <div className="login-popup-inputs">
        {currState === "Sign Up" && <input name="name" type="text" placeholder='Your name' required />}
        <input name="email" type='email' placeholder='your email' required />
        <input name="password" type="password" placeholder='password' required minLength={currState === "Sign Up" ? 8 : undefined} />
      </div>
      {error && <p className="login-error">{error}</p>}
      <button disabled={loading}>{loading ? "Please wait..." : currState === "Sign Up" ? "Create account" : "Login"}</button>
      <div className="login-popup-condition">
        <input type ='checkbox' required />
        <p>By continuing, I agree to the terms of use & privacy policy</p>
      </div>
      {currState === "Login"
      ? <p>Create a new account <span onClick={() => setCurrState("Sign Up")}>Click here</span></p>
      : <p>Already have an account?<span onClick={() => setCurrState("Login")}>Login here</span></p>
    }
    </form>
    </div>
  )
}

export default LoginPopup
