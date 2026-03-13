const apiKey = "f4cdb97b1b0ad4d679878554c5266873"; 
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
  fetch("https://gnews.io/api/v4/top-headlines?country=in&apikey=f4cdb97b1b0ad4d679878554c5266873")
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

