// so much empty

// assign variables for each ID inside the HTML Elements
const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("titleInput");
const bodyInput = document.getElementById("bodyInput");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");
const fetchButton = document.getElementById("fetchButton");
const error = document.getElementById("error");
const postList = document.getElementById("postList");


fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => {

    if (!response.ok) { // valiadtion if connectivity issue
      throw new Error("Network response was not ok");
    }

    return response.json();

  })
  .then(data => {

    console.log(data); // to see the object key/values

    fetchButton.addEventListener("click", () => {

      postList.innerHTML = "<h1>Loading...</h1>";
      error.textContent = "";

      setTimeout(() => { // added a second delay for loading

        postList.innerHTML = "";
        // displaying a set amount of objects (I just used a random number)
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
    error.innerHTML = "Error loading posts: " + err.message;
  });


postForm.addEventListener("submit", (event) => { // make sure to add event parameter so the browser doesn't actually refresh the page 
  event.preventDefault();
  // user input
  const title = titleInput.value;
  const body = bodyInput.value;

  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POxST", // replaces default 
    body: JSON.stringify({ // turns user data into a string
      title,
      body
    })
  }).then(response => {
    if (!response.ok) { // use preivous fetch validaiton 
      throw new Error("Post submission unsuccessful")
    }
    return response.json()
  }).then(data => {
    formSuccess.textContent = "Post submitted!"
    // reset form text content
    titleInput.value = "";
    bodyInput.value = "";
  }).catch(err => { // re-used previous fetch error
    formError.innerHTML = "Error loading posts: " + err.message;
  });
})

