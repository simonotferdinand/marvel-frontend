import "./home.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import getImage from "../../utils/getImage";
import noPic from "../../assets/Images/no-picture.jpg";
import { BiLogInCircle } from "react-icons/bi";
import { BiHeartCircle } from "react-icons/bi";
import { IoBook } from "react-icons/io5";

const Home = ({ search }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectIds, setSelectIds] = useState([]);

  const stockId = (id) => {
    if (selectIds.includes(id)) {
      setSelectIds(selectIds.filter((item) => item !== id));
    } else {
      setSelectIds([...selectIds, id]);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        let filters = "";
        if (search) {
          filters += "?name=" + search;
        }
        const response = await axios.get(
          `http://localhost:3000/characters${filters}`
        );
        // console.log(response.data);
        setIsLoading(false);
        setData(response.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchData();
  }, [search]);

  return isLoading ? (
    <p>En cours de chargement</p>
  ) : (
    <main>
      <div className="container">
        {data.results.map((character) => {
          const isFlip = selectIds.includes(character._id);
          return (
            <article key={character._id}>
              <section>
                {!isFlip ? (
                  <div>
                    <div className="image-container">
                      <img
                        src={
                          character.thumbnail.path ===
                          "http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available"
                            ? noPic
                            : getImage(character.thumbnail)
                        }
                        alt="character picture"
                      />
                    </div>
                    <div className="character-name-bloc">
                      <p className="character-name">{character.name}</p>
                    </div>
                  </div>
                ) : (
                  <div
                    className={
                      character.description ? "description-bloc" : "hidden"
                    }
                  >
                    <p className="character-description">
                      {character.description}
                    </p>
                  </div>
                )}
              </section>
              <div className="card-footer">
                <BiHeartCircle className="icon" />
                {character.description && (
                  <BiLogInCircle
                    className="icon"
                    onClick={() => {
                      stockId(character._id);
                    }}
                  />
                )}
                <Link to={`/comics/${character._id}`}>
                  <IoBook className="icon" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
};

export default Home;
