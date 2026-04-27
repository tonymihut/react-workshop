import { useEffect, useState } from "react";

function useTimestamp() {
  const [timestamp, setTimestamp] = useState(new Date());

  useEffect(() => {
    const timestampInterval = setInterval(() => {
      setTimestamp(new Date());
    }, 1000);

    return () => {
      clearInterval(timestampInterval);
    };
  });

  function getDate() {
    return timestamp.toLocaleDateString("ro-RO");
  }

  return {
    timestamp,
    getDate,
  };
}

export default useTimestamp;
