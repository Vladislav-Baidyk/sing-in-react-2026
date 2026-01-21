import { useState } from 'react'
import './App.css'
import iconList from './assets/images/icon-list.svg'
import imgMobile from './assets/images/illustration-sign-up-mobile.svg'
import imgTablet from './assets/images/illustration-sign-up-tablet.svg'
import imgDesktop from './assets/images/illustration-sign-up-desktop.svg'
import logo from './assets/images/icon-success.svg'
function App() {


  const [email,setEmail] = useState('');
  const [error,setError] = useState(false);
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if(value.length > 0 && !value.includes('@')){
      setError(true);
    }
    else{
      setError(false);
    }
  };

  {/* button */}
  const [clicked,SetClick] = useState(false)
  const checkClick = () =>{
    if(!error && email.length > 0){
      SetClick(true);
    }
    else{
      SetClick(false);
      setError(true); 
    }
  }
  if(!clicked){
  return (
    <>
    
     <div className='container'>
      <div className='left-part'>
                <p className='header'>Stay updated!</p >
      <p>Join 60,000+ product managers receiving monthly updates on:</p>
        <div className='galoczka'> <img src={iconList} alt="galoczka" />Product discovery and building what matters</div>
        <div className='galoczka'> <img src={iconList} alt="galoczka" />Measuring to ensure updates are a success</div>
        <div className='galoczka'> <img src={iconList} alt="galoczka" /> And much more!</div>
     
<div className='emailContainer'>
        <p>Email address</p>
        <p className={error ? 'error-show' : 'error-hide'}>Valid email required</p>
        <input type="email" value={email} onChange={handleEmailChange} className={error ? 'input-error' : 'input-success'} placeholder='email@company.com' />

</div>
     <button className='submit' onClick={() => checkClick()}>  Subscribe to monthly newsletter</button>
     </div>
      <div className='right-part'>

          <div className="illustration-container">
  <img src={imgMobile} className="img-mobile" alt="hero" />
  <img src={imgTablet} className="img-tablet" alt="hero" />
  <img src={imgDesktop} className="img-desktop" alt="hero" />
</div>
      </div>
     </div>
    </>
  )
  }

  return(
    <div className='register'>
      <div className='register-content'>
      <img className='logo' src={logo} alt="logo" />
      <h1>Thanks for subscribing!</h1>
      <p>A confirmation email  has been sent to <span className='email'>{email}</span> . Please open it and click the button inside to confirm your subscription</p>
      <button className='dismiss-button' onClick={() => SetClick(!clicked)}>Dismiss message</button>
   </div>
    </div>

  )
}

export default App
