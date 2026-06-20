import { useState } from "react";
import axios from "axios";
function App() {
  const [shortLink, setShortLink] = useState("");
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [stats, setStats] = useState(null);
  const createShortUrl = async () => {
    console.log("Button Clicked");
  try {

    const response = await axios.post(
      "http://localhost:3000/shorturls",
      {
        url,
        validity: Number(validity)
      }
    );

    console.log(response.data);

    setShortLink(response.data.shortLink);

  } catch (error) {

    console.log(error);

  }

};
const getStats = async () => {

  try {

    const shortcode =
      shortLink.split("/").pop();

    const response =
      await axios.get(
        `http://localhost:3000/shorturls/${shortcode}`
      );

    setStats(response.data);

  } catch (error) {

    console.log(error);

  }

};
  return (
    <div>

      <h1>URL Shortener</h1>

      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Validity in minutes"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
      />

      <br /><br />

      <button onClick={createShortUrl}>
  Create Short URL
</button>

<h3>{shortLink}</h3>
<button onClick={getStats}>
  Get Statistics
</button>
{stats && (
  <div>
    <p>Original URL: {stats.originalURL}</p>
    <p>Clicks: {stats.clickCount}</p>
  </div>
)}
    </div>
  );
}

export default App;