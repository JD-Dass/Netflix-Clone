import React, { useEffect, useState } from "react";
import "./Player.css";
import back_icon from "../../assets/back-button.png";
import { useNavigate, useParams } from "react-router-dom";

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1MmNjYWI3MDQ4MjRiOWVhNTkzMTNhZmY1YjYyNTA4YSIsInN...Egfww_qDCW3gE4",
    },
  };

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: "",
  });

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        if (res.results && res.results.length > 0) {
          setApiData(res.results[0]);
        } else {
          setApiData({
            name: "No trailer available",
            key: "",
            published_at: "",
            type: "",
          });
        }
      })
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="player">
      <img src={back_icon} alt="back-btn" onClick={() => navigate(-1)} />
      <iframe
        width="90%"
        height="90%"
        src={apiData.key ? `https://www.youtube.com/embed/${apiData.key}` : ""}
        title="trailer"
        frameBorder="0"
        allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at?.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};

export default Player;
