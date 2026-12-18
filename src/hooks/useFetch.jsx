import { useEffect, useState } from "react";
import { fetchDataFromApi } from "../utils/api";
export default function useFetch(url) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  });
  useEffect(() => {
    let active = true;
    setState({ data: null, loading: true, error: null });
    fetchDataFromApi(url).then((data) => {
      if (active)
        setState(
          data.error
            ? {
                data: null,
                loading: false,
                error: "The movie library is temporarily unavailable.",
              }
            : { data, loading: false, error: null },
        );
    });
    return () => {
      active = false;
    };
  }, [url]);
  return state;
}
