import { useQuery } from "@tanstack/react-query";

import { useEffect, useState } from "react";

export const Home = () => {
  const [loading, setLoading] = useState(false);
  const [words, setWords] = useState([]);
  const [targetWord, setTargetWord] = useState("");

  // TODO: some words are innapropriate prolly
  const fetchWords = async () => {
    setLoading(true);
    try {
      // const res = await fetch("https://api.frontendexpert.io/api/fe/wordle-words");
      const res = await fetch("/words.json");
      const data = await res.json();
      setWords(data);
    } catch (error) {
      console.error("Error fetching words:", error);
      setWords(["ERROR"]);
    } finally {
      setLoading(false);
    }
  };

  // const { data: words, isLoading, isError, refetch } = useQuery({
  //   queryKey: ["words"],
  //   queryFn: fetchWords,
  //   staleTime: 1000 * 60 * 1,
  //   cacheTime: 1000 * 60 * 1,
  //   refetchOnWindowFocus: false,
  // });

  useEffect(() => {
    fetchWords();
  }, []);

  return (
    <>
      <span>{loading ? "Loading..." : words[Math.floor(Math.random() * words.length)]}</span>
    </>
  )
}

export default Home;