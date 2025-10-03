import React, { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Table from "react-bootstrap/Table";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import "bootstrap/dist/css/bootstrap.css";
import UserDetails from "./components/UserDetails";


function UserList() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    company: "",
    street: "",
    city: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
  const savedUsers = localStorage.getItem("users");
  if (savedUsers) {
    setUsers(JSON.parse(savedUsers));
  } else {
    fetchitems();
  }
}, []);

const fetchitems = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  setUsers(data);
  localStorage.setItem("users", JSON.stringify(data));
};

const handleSubmit = (e) => {
  e.preventDefault();
  if (!newUser.name || !newUser.email) return;

  const createdUser = {
    id: Date.now(),
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone || "N/A",
    website: newUser.website || "N/A",
    company: { name: newUser.company || "N/A" },
    address: {
      street: newUser.street || "N/A",
      city: newUser.city || "N/A",
    },
  };

  const updatedUsers = [createdUser, ...users];
  setUsers(updatedUsers);
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  setNewUser({ name: "", email: "", phone: "", website: "", company: "", street: "", city: "" });
};


  return (
    <div className="App mx-4">
      <h1 className="text-center mt-4">Search For Users</h1>

      <Form>
        <InputGroup className="my-3">
          <Form.Control
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search For Users"
            value={search}
          />
        </InputGroup>
      </Form>

      <div className="mb-5">
        <h3 className="mb-3">Add a New User</h3>
        <Form onSubmit={handleSubmit}>
          <InputGroup className="mb-2">
            <Form.Control
              placeholder="Full Name *"
              value={newUser.name}
              onChange={(e) =>
                setNewUser({ ...newUser, name: e.target.value })
              }
            />
          </InputGroup>
          <InputGroup className="mb-2">
            <Form.Control
              placeholder="Email *"
              type="email"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
            />
          </InputGroup>
          <InputGroup className="mb-2">
            <Form.Control
              placeholder="Phone"
              value={newUser.phone}
              onChange={(e) =>
                setNewUser({ ...newUser, phone: e.target.value })
              }
            />
          </InputGroup>
          <InputGroup className="mb-2">
            <Form.Control
              placeholder="Website"
              value={newUser.website}
              onChange={(e) =>
                setNewUser({ ...newUser, website: e.target.value })
              }
            />
          </InputGroup>
          <InputGroup className="mb-2">
            <Form.Control
              placeholder="Company Name"
              value={newUser.company}
              onChange={(e) =>
                setNewUser({ ...newUser, company: e.target.value })
              }
            />
          </InputGroup>
          <InputGroup className="mb-2">
            <Form.Control
              placeholder="Street"
              value={newUser.street}
              onChange={(e) =>
                setNewUser({ ...newUser, street: e.target.value })
              }
            />
          </InputGroup>
          <InputGroup className="mb-2">
            <Form.Control
              placeholder="City"
              value={newUser.city}
              onChange={(e) =>
                setNewUser({ ...newUser, city: e.target.value })
              }
            />
          </InputGroup>

          {error && <p className="text-danger">{error}</p>}

          <button className="btn btn-primary" type="submit">
            Add User
          </button>
        </Form>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th className="p-2 fs-5">Full Name</th>
            <th className="p-2 fs-5">Email</th>
            <th className="p-2 fs-5">Company's Name</th>
          </tr>
        </thead>
        <tbody>
          {users
            .filter((user) =>
              search === ""
                ? true
                : user.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((user) => (
              <tr key={user.id}>
                <td className="p-2">
                  <Link
                    to={`/user/${user.id}`}
                    state={{ user }}
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    {user.name}
                  </Link>
                </td>
                <td className="p-2">{user.email}</td>
                <td className="p-2">{user.company?.name}</td>
              </tr>
            ))}
        </tbody>
      </Table>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<UserList />} />
      <Route path="/user/:id" element={<UserDetails />} />
    </Routes>
  );
}

export default App;
