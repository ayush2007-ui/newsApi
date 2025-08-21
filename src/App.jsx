import { useEffect, useState } from "react"
import "./App.css";


function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch("https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=0d6362b006ce448dbc9186d4cd77a9d0")
        const result = await response.json();
        setData(result.articles)
      } catch (error) {
        console.log(error.message);
      }
    }
    fetchNews();
  }, [])

  console.log(data);


  return (
    <div className="container">
    {(data && data.length>0) ? (
      data.map((news)=>(
        <div className="div-container">
         <h1>{news.title}</h1>
         <img src={news.urlToImage} id="news-img" />
         <p>{news.description}</p>
        </div>
      ))
    
  ) : (
    <div>
    <h1>news not available</h1>
    </div>
  )}
  </div>
  )

}

export default App;