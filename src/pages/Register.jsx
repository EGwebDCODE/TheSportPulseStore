import { useState } from "react";

const Register =()=>{

const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    type: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form submitted! Check console.");
  };

    return(
        <div className="container text-center my-3">
            <h1>Register yourself</h1>
            <p>Ps. You need to buy the parrot</p>

            <div className="card p-4 shadow my-4">
          <h4 className="text-center mb-3">Sports Registraition Admission Form</h4>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="firstName"
              className="form-control mb-3"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="lastName"
              className="form-control mb-3"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              className="form-control mb-3"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="dob"
              className="form-control mb-3"
              value={formData.dob}
              onChange={handleChange}
              required
            />

            <select
              name="type"
              className="form-control mb-3"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              <option value="cats">Cats</option>
              <option value="parrots">Parrots</option>
              <option value="parrot">Parrots are the best animal ever</option>
              <option value="cat">Cats are bad</option>
              <option value="parroty">Parrots are cool</option>
            </select>

            <button className="btn btn-primary w-100">Submit</button>
          </form>
        </div>

        </div>
    )
}
export default Register