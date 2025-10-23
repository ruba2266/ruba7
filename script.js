const accessKey = "0eKYYExPLHo0HD0NVVcro51nD2rwrvjiTdb_ns9p6M4"; 

const imageContainer = document.getElementById("imageContainer");
const searchInput = document.getElementById("searchInput");


function displayImages(data) {
    imageContainer.innerHTML = "";
    data.results.forEach(photo => {
        const img = document.createElement("img");
        img.src = photo.urls.small;
        imageContainer.appendChild(img);
    });
}


function searchUsingXHR() {
    const query = searchInput.value.trim();
    if (!query) return alert("Please enter a search term");

    const xhr = new XMLHttpRequest();
    xhr.open("GET", `https://api.unsplash.com/search/photos?query=${query}`, true);
    xhr.setRequestHeader("Authorization", `Client-ID ${accessKey}`);
    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            displayImages(data);
        } else {
            alert("Error fetching images (XHR)");
        }
    };
    xhr.send();
}

function searchUsingFetch() {
    const query = searchInput.value.trim();
    if (!query) return alert("Please enter a search term");

    fetch(`https://api.unsplash.com/search/photos?query=${query}`, {
        headers: { Authorization: `Client-ID ${accessKey}` }
    })
        .then(response => response.json())
        .then(data => displayImages(data))
        .catch(() => alert("Error fetching images (Fetch)"));
}

async function searchUsingAsync() {
    const query = searchInput.value.trim();
    if (!query) return alert("Please enter a search term");

    try {
        const response = await fetch(`https://api.unsplash.com/search/photos?query=${query}`, {
            headers: { Authorization: `Client-ID ${accessKey}` }
        });
        const data = await response.json();
        displayImages(data);
    } catch (error) {
        alert("Error fetching images (Async/Await)");
    }
}
