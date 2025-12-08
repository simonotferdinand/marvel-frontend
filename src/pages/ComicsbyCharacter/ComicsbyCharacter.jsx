import "./comicsbyCharacter.css";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import getImage from "../../utils/getImage";

const ComicsbyCharacter = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { characterId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/comics/${characterId}`
        );
        console.log(response.data);
        setData(response.data);
        setIsLoading(false);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchData();
  }, [characterId]);

  return isLoading ? (
    <p>En cours de chargement...</p>
  ) : (
    <section className="comicsbycharacter container">
      <h3>{data.name}</h3>
      <div>
        {data.comics.map((comics) => {
          return (
            <article key={comics._id} className="comic">
              <img src={getImage(comics.thumbnail)} alt="" />
              <p>{comics.title}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ComicsbyCharacter;
