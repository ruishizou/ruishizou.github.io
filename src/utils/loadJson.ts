import { useEffect, useState } from "react";
import { useLoadingState } from "../store/loadingState";

const requests = new Map<string, Promise<unknown>>();
const results = new Map<string, unknown>();

export function loadJson<T>(url: string): Promise<T> {
  let request = requests.get(url);
  if (!request) {
    const { startLoading, finishLoading, setError } = useLoadingState.getState();
    startLoading();
    request = fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load ${url} (HTTP ${response.status})`);
        }
        return response.json();
      })
      .then(
        (json) => {
          results.set(url, json);
          return json;
        },
        (err: Error) => {
          setError(err.message);
          throw err;
        },
      )
      .finally(finishLoading);
    requests.set(url, request);
  }
  return request as Promise<T>;
}

export function useJson<T>(url: string): T | undefined {
  const [data, setData] = useState<T | undefined>(() => results.get(url) as T | undefined);
  useEffect(() => {
    let active = true;
    loadJson<T>(url).then(
      (result) => active && setData(result),
      () => {},
    );
    return () => {
      active = false;
    };
  }, [url]);
  return data;
}
