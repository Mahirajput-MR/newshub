const apiKey = "b7be61b96cd9474f8da6d0564b4f9916"; 
const newsContainer = document.getElementById("newsContainer");
const searchBtn = document.getElementById("searchBtn");
const topicInput = document.getElementById("topicInput");

// Load default news on page load
window.onload = () => {
  fetchNews("technology"); // default topic
};

searchBtn.addEventListener("click", () => {
  const topic = topicInput.value || "general";
  fetchNews(topic);
});

function fetchNews(topic) {
  fetch(`https://newsapi.org/v2/everything?q=${topic}&apiKey=${apiKey}`)
    .then(response => response.json())
    .then(data => {
      newsContainer.innerHTML = "";
      data.articles.forEach(article => {
        const div = document.createElement("div");
        div.className = "article";
        div.innerHTML = `
          <img src="${article.urlToImage || 'https://via.placeholder.com/300x160'}" alt="news image">
          <div class="card-content">
            <h3>${article.title}</h3>
            <p>${article.description || ''}</p>
            <a href="${article.url}" target="_blank" class="read-btn">Read More</a>
          </div>
        `;
        newsContainer.appendChild(div);
      });
    })
    .catch(error => console.error("Error fetching news:", error));
}
