import React, { useState } from "react";


const Login = () => {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [errors, setErrors] = useState({});
const [success, setSuccess] = useState("");


const validate = () => {
let errors = {};


if (!email) {
errors.email = "Email is required";
} else if (!/\S+@\S+\.\S+/.test(email)) {
errors.email = "Invalid email format";
}
if (!password) {
errors.password = "Password is required";
} else if (password.length < 6) {
errors.password = "Password must be at least 6 characters";
}


return errors;
};


const handleSubmit = (e) => {
e.preventDefault();

setSuccess("");


const validationErrors = validate();
if (Object.keys(validationErrors).length > 0) {
setErrors(validationErrors);
} else {
setErrors({});
setSuccess("Login successful ✅");
console.log("Email:", email);
console.log("Password:", password);
}
};


return (
<div className="login-box">
<h2>Login</h2>
{success && <p className="success">{success}</p>}


<form onSubmit={handleSubmit}>
<div className="form-group">
<label>Email</label>

<input
type="text"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>
{errors.email && <span className="error">{errors.email}</span>}
</div>


<div className="form-group">
<label>Password</label>
<input
type="password"
value={password}
onChange={(e) => setPassword(e.target.value)}
/>
{errors.password && (
<span className="error">{errors.password}</span>
)}
</div>


<button type="submit">Login</button>
</form>
</div>
);
};


export default Login;