import React, { useEffect, useState } from 'react';
export const useFetch = (apiPath,queryTerm ="" ) => {
    const [data,setData]= useState([]);
    const [error, setError] = useState(null);
    const key = import.meta.env.VITE_API_KEY;
    if (!key) {
        console.warn("VITE_API_KEY is missing! Please add it to your environment variables.");
    }

    const url = `https://api.tmdb.org/3/${apiPath}?api_key=${key}&query=${queryTerm}`;

    useEffect(()=>{
        async function fetchMovies() {
            try {
                const res = await fetch(url);
                if (!res.ok) {
                    throw new Error("Network response was not ok");
                }
                const jsonData = await res.json();
                setData(jsonData.results || []);
            } catch (err) {
                console.error("Fetch error:", err);
                setError("Unable to connect to TMDB API. Please check your internet connection or use a VPN.");
                setData([]);
            }
        }
        fetchMovies()
    },[url]);
    return {data, error}
}