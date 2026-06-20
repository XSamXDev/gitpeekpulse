import {  useContext, useEffect, useRef, useState } from "react";
import UserContext from "../context/Context";
import geminiCall from "../services/gemini";
import handleDownload from "../services/imageDownload";

function ProfileCard() {
  const { data } = useContext(UserContext);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const element = useRef(null);

  useEffect(() => {
    const run = async () => {
      if (!data?.login) return;
      setLoading(true);
      const response = await geminiCall(data);
      setSummary(response || "");
      setLoading(false);
    };

    run();
  }, [data]);

  return (
    <>
      <div className="flex flex-col gap-y-2 justify-center items-center">
        <div
          ref={element}
          className="card bg-base-100 w-96 shadow-sm items-center   "
        >
          <figure>
            <img src={data.avatar_url} />
          </figure>
          <div className="card-body ">
            <h2 className="card-title">Name: {data.name} </h2>
            <h3 className="card-title">Followers: {data.followers} </h3>
            <h3 className="card-title">Following: {data.following} </h3>
            {data.location && <h4>Location: {data.location}</h4>}
            {loading ? <p>Loading about ........</p> : <p> {summary}</p>}
          </div>
        </div>
        <div>
          <button
            onClick={() => handleDownload(element.current)}
            className="btn btn-primary mb-2"
          >
            Download
          </button>
        </div>
      </div>
    </>
  );
}

export default ProfileCard;
