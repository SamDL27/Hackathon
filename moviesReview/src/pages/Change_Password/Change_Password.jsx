function Change_Password() {
  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Change Password Up</h2>

        <div class="col">
          <label htmlFor="">Current Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="*********"
            aria-label="Current Password"
          />
        </div>
        <div class="col">
          <label htmlFor="">New Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="*********"
            aria-label="New Password"
          />
        </div>
        <div class="col">
          <label htmlFor="">Confirm Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="*********"
            aria-label="Confirm Password"
          />
          <button className="btn btn-primary w-100 mt-3">Save Changes</button>
        </div>
      </div>
    </div>
  );
}

export default Change_Password;
