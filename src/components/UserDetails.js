import React, { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";

function UserDetails() {
  const { id } = useParams();
  const location = useLocation();
  const [user, setUser] = useState(location.state?.user || null);

  useEffect(() => {
    if (!user) {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => res.json())
        .then((data) => setUser(data));
    }
  }, [id, user]);

  if (!user) return <h2 className="text-center mt-4">Loading...</h2>;

  return (
    <div className="container mt-4">
      <h1 className="mb-4">User Details</h1>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <p><strong>Company:</strong> {user.company?.name}</p>
      <p>
        <strong>Address:</strong>{" "}
        {user.address?.street}, {user.address?.city}
      </p>
      <Link to="/" className="btn btn-primary mt-3">← Back to List</Link>
    </div>
  );
}

export default UserDetails;
