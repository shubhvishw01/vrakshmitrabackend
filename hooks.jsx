import react from "react";
import { useState, useEffect } from "react";

function counterApp() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Count :{count}</h1>
      <button onClick={() => setCount(count + 1)}> Increment+ </button>
    </div>
  );
}

useEffect(() => {
  // Side effect logic here
  return () => {
    // Cleanup logic here
  };
}, [dependencies]);

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}
