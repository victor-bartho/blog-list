import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    //async logic here, changing states as it goes.
    const aborter = new AbortController();
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(url, { signal: aborter.signal });
        if (!response.ok) {
          throw Error(
            `could not fetch the data: ${response.status} - ${response.statusText}`,
          );
        }
        const fetchedData = await response.json();
        setData(fetchedData);
      } catch (e) {
        if (e.name === "AbortError") {
          console.log("fetch aborted");
        } else {
          console.log(e.message);
          setError(true);
        }
      } finally {
        if (!aborter.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => aborter.abort();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
