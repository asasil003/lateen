import { useState } from 'react';
function LoginModal({ show, onClose }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (!show) return null

  return (
    <div className="filter-modal-backdrop" onClick={onClose}>
      <div className="filter-modal-panel login-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        
        <h3 className="login-title">Login</h3>
        
        <form className="login-form">
          <div className="form-group mb-3">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-control" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className="form-group mb-3">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button type="submit" className="btn btn-dark w-100 mb-3">Login</button>
        </form>
        
        <p className="text-center small text-muted">Don't have an account? <a href="#" className="link-dark">Sign up</a></p>
      </div>
    </div>
  )
}
export default LoginModal;