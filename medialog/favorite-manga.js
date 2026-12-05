// Here we define our query as a multi-line string
// Storing it in a separate .graphql/.gql file is also possible
var query = `
query  
Favourites($userId: Int){
  User(id: $userId){
    favourites {
      manga{
        nodes {
          coverImage {
            extraLarge
          }
          title {
            english
            romaji
          }
        }
      }}}}
`;

// Define our query variables and values that will be used in the query request
var variables = {
    userId: 7632046,
};

// Define the config we'll need for our Api request
var url = 'https://graphql.anilist.co',
    options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
            query: query,
            variables: variables
        })
    };

// Make the HTTP Api request
fetch(url, options).then(handleResponse)
    .then(handleData)

function handleResponse(response) {
    return response.json().then(function (json) {
        return response.ok ? json : Promise.reject(json);
    });
}

function handleData(data) {
    console.log(data);
}
function handleData(data) {
            const container = document.getElementById('manga-container');

// Traverse the nested JSON structure returned by AniList
 const nodes = data.data.User.favourites.manga.nodes;

nodes.forEach(node => {
                    const title = node.title.english || node.title.romaji;
                    
 // Create HTML elements for each manga
                    const mediabox = `
                        <div class="mediabox">
                            <img src="${node.coverImage.extraLarge}" alt="${title}">
                            <h4>${title}</h4>
                        </div>
                    `;
                    container.innerHTML += mediabox;
                });
        }