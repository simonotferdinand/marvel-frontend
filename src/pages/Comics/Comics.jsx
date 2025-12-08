import "./comics.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import getImage from "../../utils/getImage";

const Comics = ({ search }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let filters = "";
        if (search) {
          filters += "?title=" + search;
        }
        const response = await axios.get(
          `http://localhost:3000/comics${filters}`
        );
        console.log(response.data);
        setIsLoading(false);
        setData(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchData();
  }, [search]);

  return isLoading ? (
    <p>En cours de chargement...</p>
  ) : (
    <section className="comics-page container">
      {data.results.map((comics) => {
        return (
          <article className="comic">
            <img src={getImage(comics.thumbnail)} alt="comics picture" />
            <h2>{comics.title}</h2>
            <p>{comics.description}</p>
          </article>
        );
      })}
    </section>
  );
};

export default Comics;
