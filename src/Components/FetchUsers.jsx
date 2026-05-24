import React, { useState } from "react";

const FetchUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const [show, setShow] = useState(false);

  const handleClick = async () => {
    if (show) {
      setShow(false);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!response.ok) {
        throw new Error("Something went wrong");
      }
      const fetchedData = await response.json();
      setUsers(fetchedData);
      setShow(true);
    } catch (caughtErr) {
      setErrMsg(caughtErr.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleClick}>
        {show ? "Hide Users" : "Show Users"}
      </button>

      {loading && <h1>Loading.....</h1>}

      {errMsg && <h1>{errMsg}</h1>}

      {show &&
        users.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
          </div>
        ))}
    </div>
  );
};

export default FetchUsers;
