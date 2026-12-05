// Here we define our query as a multi-line string
// Storing it in a separate .graphql/.gql file is also possible
var query = `
query ( $userId: Int!) {
  MediaListCollection(type: ANIME, userId: $userId status: CURRENT) {
    lists {
      name
      entries {
        id
        progress
        media {
          id
         episodes
          title {
            romaji
            english
          }
        coverImage {extraLarge}
        }
      }
    }
  }
}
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
    .catch(handleError);

function handleResponse(response) {
    return response.json().then(function (json) {
        return response.ok ? json : Promise.reject(json);
    });
}

function handleData(data) {
    console.log(data);
}

function handleError(error) {
    alert('Error, check console');
    console.error(error);
}
function handleData(data) {
            const container = document.getElementById('manga-container1');

// Traverse the nested JSON structure returned by AniList
 const lists = data.data.MediaListCollection.lists;
         
lists.forEach(list => {
                list.entries.forEach(entry => {
                    const manga = entry.media;
                    const title = manga.title.english || manga.title.romaji;
					const progress = entry.progress;
					const episodes = manga.episodes;
 // Create HTML elements for each manga
                    const mediabox = `
                        <div class="mediabox">
                            <img src="${manga.coverImage.extraLarge}" alt="${title}">
                            <h4>${title}</h4>
                            <p class="progress">${progress}/${episodes} episodes</p>
                        </div>
                    `;
                    container.innerHTML += mediabox;
                });
            });
        }