const videoCardContainer = document.querySelector('.video-container');

let api_key = "AIzaSyAUr7My7JFi12Kykrqq0H5VNE9ib2bSZJE";
let base_url = "https://www.googleapis.com/youtube/v3/videos?";
let channel_http = "https://www.googleapis.com/youtube/v3/channels?";

// Fetch most popular videos in India
fetch(base_url + new URLSearchParams({
    key: api_key,
    part: 'snippet',
    chart: 'mostPopular',
    maxResults: 50,
    regionCode: 'IN'
}))
.then(res => res.json())
.then(data => {
    console.log(data); // Inspect the data

    data.items.forEach(item => {
        getChannelIcon(item); // Get channel icon
    });
})
.catch(err => console.error("API fetch error:", err));

const getChannelIcon = (video_data) => {
    fetch(channel_http + new URLSearchParams({
        key: api_key,
        part: 'snippet',
        id: video_data.snippet.channelId
    }))
    .then(res => res.json())  // ✅ FIXED HERE
    .then(data => {
        video_data.channelThumbnail = data.items[0].snippet.thumbnails.default.url;
        makeVideoCard(video_data)
           // Will contain channel info including icon
    })
    .catch(err => console.error("Channel API error:", err));
};

const makeVideoCard = (data) => {
    videoCardContainer.innerHTML += `
      <div class="video" onclick="location.href='https://youtube.com/watch?v=${data.id}'">
            <img src="${data.snippet.thumbnails.high.url}" class="thumbnail" alt="">
            <div class="content">
                <img src="${data.channelThumbnail}" class="channel-icon" alt="">
                <div class="info">
                    <h4 class="title">${data.snippet.title}</h4>
                    <p class="channel-name">${data.snippet.channelTitle}</p>
                </div>
            </div>
        </div>`;
};


//Search Bar

const searchInput =  document.querySelector('.search-bar');
const searchBtn = document.querySelector('.search-btn');
let searchLink = "https://www.youtube.com/results?search_query=";

searchBtn.addEventListener('click',()=>{
    if(searchInput.value.length){
        location.href = searchLink+searchInput.value;
    }
})

//side bar
const filterOptions = document.querySelectorAll('.filter-option');
filterOptions.forEach(option => {
  option.addEventListener('click', function() {
    filterOptions.forEach(opt => opt.classList.remove('active'));
    this.classList.add('active');
  });
});

// Side bar links
const linkOptions = document.querySelectorAll('.links');
linkOptions.forEach(link => {
  link.addEventListener('click', function() {
    linkOptions.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

//HAmburger Menu// Wait until page is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.querySelector(".toggle-btn");
    const sideBar = document.querySelector(".side-bar");

    // When hamburger clicked
    toggleBtn.addEventListener("click", function () {
        sideBar.classList.toggle("active");
    });
});

