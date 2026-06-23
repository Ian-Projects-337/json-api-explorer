//fetch and display post

//1. Getting elements using id(post: button- fetchbutton,error and postlist))
const fetchButton = document.getElementById("fetchButton");
const errorMessage = document.getElementById("error");
const postList = document.getElementById("postList");


//writing function for Posts(fetching data and displaying the data )

//function for fetchPosts
async function fetchPosts() {
  postList.innerHTML = "Loading..";
  errorMessage.textContent = "";
  try {

    const response = await fetch("https://jsonplaceholder.typicode.com/posts"); //request method :GET 


    if (!response.ok) {
      throw new Error(": failed to fetch");
    }
    const posts = await response.json();



    renderPosts(posts);    //will display the fetched data on the page,
  } catch (error) {
    postList.innerHTML = "";
    errorMessage.textContent = "Error" + error.message;
  }

}


fetchButton.addEventListener("click", fetchPosts);

//function for renderPosts
function renderPosts(posts) {
  postList.innerHTML = "";

  posts.forEach(function (eachitem) {
    const div = document.createElement("div");
    div.innerHTML = `
    <h3>${eachitem.title}</h3>
    <p>${eachitem.body}</p>
    <hr>
`;

    postList.appendChild(div);


  });
}







fetchButton.addEventListener("click", fetchPosts);

//function for renderPosts
function renderPosts(posts) {
  postList.innerHTML = "";

  posts.forEach(function (eachitem) {
    const div = document.createElement("div");
    div.innerHTML = `
    <h3>${eachitem.title}</h3>
    <p>${eachitem.body}</p>
    <hr>
`;

    postList.appendChild(div);


  });
}


postForm.addEventListener("submit", async (event) => { // make sure to add event parameter so the browser doesn't actually refresh the page 
  event.preventDefault();
  // user input
  const title = titleInput.value;
  const body = bodyInput.value;

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST", // replaces default
      headers: { "Content-Type": "Applicaiton/JSON" }, // specifies the format of request body
      body: JSON.stringify( // turns user data into a string
        {
          title,
          body
        })
    });
    if (!response.ok) { // valiadtion if connectivity issue
      throw new Error("Post submission unsuccessful")


    } const data = await response.json;
    {
      alert("Form submitted!");
      formSuccess.textContent = "Post submitted!"
      // reset form text content
      titleInput.value = "";
      bodyInput.value = "";
    }

  } catch (error) {
    formError.innerHTML = "Error submitting posts: " + err.message;
  }
});


