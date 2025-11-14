function Edit_Profile() {
  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Edit Profile</h2>

        <div class="row">
          <div class="col">
            <label htmlFor="">First Name</label>
            <input
              type="text"
              class="form-control"
              placeholder="John"
              aria-label="First name"
            />
          </div>
          <div class="col">
            <label htmlFor="">Last Name</label>
            <input
              type="text"
              class="form-control"
              placeholder="Doe"
              aria-label="Last name"
            />
          </div>
        </div>
        <div class="col">
          <label htmlFor="">Email Address</label>
          <input
            type="email"
            className="form-control"
            placeholder="john@mail"
            aria-label="Email"
          />
        </div>
        <div class="col">
          <label htmlFor="">Phone Number</label>
          <input
            type="tel"
            className="form-control"
            placeholder="+1234567890"
            aria-label="Phone Number"
          />
        </div>
        <div class="col">
          <label htmlFor="">Date Of Birth</label>
          <input
            type="date"
            className="form-control"
            placeholder="Date of Birth"
            aria-label="Date of Birth"
          />
        </div>

        <button className="btn btn-primary w-100 mt-3">Save Changes</button>
      </div>
    </div>
  );
}
export default Edit_Profile;
