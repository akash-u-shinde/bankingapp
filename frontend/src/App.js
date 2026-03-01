import React, { useEffect, useState } from 'react';

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("/api/health")
      .then(res => res.json())
      .then(data => setData(data.status));
  }, []);

  return (
    <div>
      <h1>Banking Application</h1>
      <p>{data}</p>
    </div>
  );
}

export default App;
