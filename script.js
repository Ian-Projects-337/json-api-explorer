// so much empty

// add constants for each ID inside the HTML Elements
const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("titleInput");
const bodyInput = document.getElementById("bodyInput");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");
const fetchButton = document.getElementById("fetchButton");
const error = document.getElementById("error");
const postList = document.getElementById("postList");

fetch("https://jsonplaceholder.typicode.com/postsxxx")
  .then(response => {

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    return response.json();

  })
  .then(data => {

    console.log(data);

    fetchButton.addEventListener("click", () => {

      postList.innerHTML = "<h1>Loading...</h1>";
      error.textContent = "";

      setTimeout(() => {

        postList.innerHTML = "";

        for (let i = 0; i < 5; i++) {

          const h3 = document.createElement("h3");
          h3.textContent = data[i].title;

          const p = document.createElement("p");
          p.textContent = data[i].body;

          postList.appendChild(h3);
          postList.appendChild(p);
        }

      }, 1000);

    });

  })
  .catch(err => {
    error.innerHTML = `<span>Error loading messages</span>`;
    console.error(err);
  });
