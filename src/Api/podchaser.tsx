import { Route } from './Route';


// export default class Podchaser {
//     token: string;
//     constructor(token: string) {
//         this.token = token;
//     }
//     post_request(query: string, variables: object, callback: any, errorcallback: any) {

//         if (this.token == "" || this.token == undefined || this.token == null) {
//             console.error("podchaser", "token not filling ....");
//             errorcallback("token not filling ....");
//             return;
//         }
//         if (query == "" || query == undefined || query == null) {
//             console.error("podchaser", "query not filling ....");
//             errorcallback("query not filling ....");
//             return;
//         }
//         var myHeaders = new Headers();
//         myHeaders.append("Authorization", "Bearer " + this.token);
//         myHeaders.append("Content-Type", "application/json");

//         var graphql = JSON.stringify({
//             query: query,
//             variables: variables
//         });
//         var requestOptions: object = {
//             method: 'POST',
//             headers: myHeaders,
//             body: graphql,
//             redirect: 'follow'
//         };

//         fetch(Route.podchaser_root, requestOptions)
//             .then(response => response.text())
//             .then(result => callback(JSON.parse(result)))
//             .catch(error => errorcallback(error));
//     }

//     podcasts(
//         searchTerm: string = "",
//         first: number = 10,
//         page: number = 0,
//         callback: any,
//         errorcallback: any
//     ) {
//         var query = "";
//         var variables: object = {};
//         if (searchTerm == "") {
//             query = "query {\n    podcasts {\n        paginatorInfo{\n            count\n            currentPage\n            firstItem\n            hasMorePages\n            lastItem\n            lastPage\n            perPage\n            total\n        }\n        data {\n            id\n            title\n            description\n            sanitizedDescription\n            htmlDescription\n            imageUrl\n            language\n            categories{\n                title\n                slug\n            }\n            lists{\n                data{\n                    title\n                    url\n                }\n            }\n            episodes{\n                data{\n                    audioUrl\n                    imageUrl\n                }\n            }\n            author{\n                email\n                name\n            }\n          }\n    }\n}";
//             variables = {};
//         } else {
//             query = "query($searchTerm:String,$first:Int , $page:Int){\n    podcasts(\n        first:  $first\n        page:  $page\n        searchTerm: $searchTerm\n\n                ) {\n          paginatorInfo{\n            count\n            currentPage\n            firstItem\n            hasMorePages\n            lastItem\n            lastPage\n            perPage\n            total\n          }\n          data {\n            id\n            title\n            description\n            sanitizedDescription\n            htmlDescription\n            imageUrl\n            language\n            categories{\n                title\n                slug\n            }\n            lists{\n                data{\n                    title\n                    url\n                }\n            }\n            episodes{\n                data{\n                    audioUrl\n                    imageUrl\n                }\n            }\n            author{\n                email\n                name\n            }\n          }\n    }\n}";
//             variables = { "searchTerm": searchTerm, "first": first, "page": page };
//         }

//         this.post_request(query, variables, callback, errorcallback);

//     }

//     podcastsByCategory(
//         categories: string[] = [""],
//         first: number = 10,
//         page: number = 0,
//         callback: any,
//         errorcallback: any
//     ) {
//         var query = "";
//         var variables: object = {};

//         query = "query($categories: [String],$first:Int , $page:Int){\n    podcasts(\n        filters: {\n            categories : $categories\n        }\n        first:  $first\n        page:  $page\n                ) {\n          paginatorInfo{\n            count\n            currentPage\n            firstItem\n            hasMorePages\n            lastItem\n            lastPage\n            perPage\n            total\n          }\n          data {\n            id\n            title\n            description\n            sanitizedDescription\n            htmlDescription\n            imageUrl\n            language\n            categories{\n                title\n                slug\n            }\n            lists{\n                data{\n                    title\n                    url\n                }\n            }\n            episodes{\n                paginatorInfo{\n                    count\n                    currentPage\n                    firstItem\n                    hasMorePages\n                    lastItem\n                    lastPage\n                    perPage\n                    total\n                }\n                data{\n                    audioUrl\n                    imageUrl\n                }\n            }\n            author{\n                email\n                name\n            }\n          }\n    }\n}";
//         variables = { "categories": categories, "first": first, "page": page };

//         this.post_request(query, variables, callback, errorcallback);

//     }

//     podcastsById(
//         id: string = "",
//         first: number = 10,
//         page: number = 0,
//         callback: any,
//         errorcallback: any
//     ) {
//         var query = "";
//         var variables: object = {};

//         query= "query($id:String!, $first:Int, $page:Int){\n    podcast(\n        identifier:{\n            id:$id\n            type:PODCHASER\n        }\n        ) {\n          \n            id\n            title\n            description\n            sanitizedDescription\n            htmlDescription\n            imageUrl\n            language\n            categories{\n                title\n                slug\n            }\n            lists{\n                data{\n                    title\n                    url\n                }\n            }\n            episodes(\n                first:$first\n                page:$page\n                ){\n                paginatorInfo{\n                    count\n                    currentPage\n                    firstItem\n                    hasMorePages\n                    lastItem\n                    lastPage\n                    perPage\n                    total\n                }\n                data{\n                     id\n            title\n            description\n            htmlDescription\n            airDate\n            imageUrl\n            audioUrl\n            url\n            fileSize\n            guid\n            length\n            explicit\n                }\n            }\n            author{\n                email\n                name\n            }\n            \n          \n    }\n}";
//         variables = { "id": id, "first": first, "page": page };

//         this.post_request(query, variables, callback, errorcallback);

//     }

//     episods(
//         searchTerm: string = "",
//         first: number = 10,
//         page: number = 0,
//         callback: any,
//         errorcallback: any
//     ) {
//         var query = "";
//         var variables: object = {};
//         if (searchTerm == "") {
//             query = "query($first:Int , $page:Int){\n    episodes(\n        first:  $first\n        page:  $page\n        \n                ) {\n          paginatorInfo{\n            count\n            currentPage\n            firstItem\n            hasMorePages\n            lastItem\n            lastPage\n            perPage\n            total\n          }\n          data {\n            id\n            title\n            description\n            htmlDescription\n            airDate\n            imageUrl\n            audioUrl\n            url\n            fileSize\n            guid\n            length\n            explicit\n          }\n    }\n}";
//             variables = { "first": first, "page": page };
//         } else {
//             query = "query($searchTerm:String,$first:Int , $page:Int){\n    episodes(\n        first:  $first\n        page:  $page\n        searchTerm: $searchTerm\n\n                ) {\n          paginatorInfo{\n            count\n            currentPage\n            firstItem\n            hasMorePages\n            lastItem\n            lastPage\n            perPage\n            total\n          }\n          data {\n            id\n            title\n            description\n            htmlDescription\n            airDate\n            imageUrl\n            audioUrl\n            url\n            fileSize\n            guid\n            length\n            explicit\n          }\n    }\n}";
//             variables = { "searchTerm": searchTerm, "first": first, "page": page };
//         }

//         this.post_request(query, variables, callback, errorcallback);

//     }

//     episodById(
//         podcast_id: string = "",
//         episode_id: string = "",
//         callback: any,
//         errorcallback: any
//     ) {
//         var query = "";
//         var variables: object = {};

//         query = "query($episode_id:String!,$podcast_id : String!){\n    episode(\n        identifier: {\n            id:$episode_id\n            type:PODCHASER\n            podcast: {\n                id:$podcast_id\n                type:PODCHASER\n            }\n        }\n        ) {\n          \n            id\n            title\n            description\n            htmlDescription\n            airDate\n            imageUrl\n            audioUrl\n            url\n            fileSize\n            guid\n            length\n            explicit\n          \n    }\n}";
//         variables = { "episode_id": "25000513", "podcast_id": "614549" };

//         this.post_request(query, variables, callback, errorcallback);

//     }

// }


export default class Podcast {

  GET(
    controller: string,
    secretkey: string = '',
    params: string = '',
    Callback: (data: any) => void,
    ErrorCallback: (eror: string) => void
  ) {
    fetch(Route.podcastroot + controller + '?' + params, {
      method: 'GET',
      headers: {
        'X-ListenAPI-Key': secretkey,
      },
      redirect: 'follow'
    })
      .then(function (data) {
        data.json().then(dd => {
          console.log('data====>>>', dd)
          Callback(dd)
        });
      })
      .catch(function (error) {
        ErrorCallback(error)
      });
  }
}
// const axios = require('axios');
// const queryString = require('query-string');

// const API_BASE_PROD = 'https://listen-api.listennotes.com/api/v2';

// const API_BASE_TEST = 'https://listen-api-test.listennotes.com/api/v2';

// const defaultUserAgent = 'podcasts-api-js';

// const Client = (config = {}) => {
//   config = config;

//   axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
//  const httpClient = axios.create({
//     baseURL: config.apiKey ? API_BASE_PROD : API_BASE_TEST,
//     timeout: 30000,
//     headers: {
//       'X-ListenAPI-Key': config.apiKey || '',
//       'User-Agent': config.userAgent || defaultUserAgent,
//     },
//   });

//   const _post = (path, params:any) =>httpClient.post(path, queryString.stringify(params));

//   const search = (params:any) =>httpClient.get('/search', { params });

//   const typeahead = (params:any) => httpClient.get('/typeahead', { params });

//   const spellcheck = (params:any) =>httpClient.get('/spellcheck', { params });

//   const fetchRelatedSearches = (params:any) => httpClient.get('/related_searches', { params });

//   const fetchTrendingSearches = (params:any) => httpClient.get('/trending_searches', { params });

//   const fetchBestPodcasts = (params:any) => httpClient.get('/best_podcasts', { params });

//   const fetchPodcastById = (params:any) => {
//     const { id, ...otherParams } = params;
//     return httpClient.get(`/podcasts/${id}`, {
//       params: otherParams,
//     });
//   };

//   const fetchEpisodeById = (params:any) => {
//     const { id, ...otherParams } = params;
//     return httpClient.get(`/episodes/${id}`, {
//       params: otherParams,
//     });
//   };

//   const batchFetchPodcasts = (params:any) =>  _post('/podcasts', params);

//   const batchFetchEpisodes = (params:any) =>  _post('/episodes', params);

//   const fetchCuratedPodcastsListById = (params:any) => {
//     const { id, ...otherParams } = params;
//     return httpClient.get(`/curated_podcasts/${id}`, {
//       params: otherParams,
//     });
//   };

//   const fetchCuratedPodcastsLists = (params:any) =>httpClient.get('/curated_podcasts', { params });

//   const fetchPodcastGenres = (params:any) => httpClient.get('/genres', { params });

//   const fetchPodcastRegions = (params:any) => httpClient.get('/regions', { params });

//   const fetchPodcastLanguages = (params:any) => httpClient.get('/languages', { params });

//   const justListen = (params:any) => httpClient.get('/just_listen', { params });

//   const fetchRecommendationsForPodcast = (params:any) => {
//     const { id, ...otherParams } = params;
//     return httpClient.get(`/podcasts/${id}/recommendations`, {
//       params: otherParams,
//     });
//   };

//   const fetchRecommendationsForEpisode = (params:any) => {
//     const { id, ...otherParams } = params;
//     return httpClient.get(`/episodes/${id}/recommendations`, {
//       params: otherParams,
//     });
//   };

//   const fetchPlaylistById = (params:any) => {
//     const { id, ...otherParams } = params;
//     return httpClient.get(`/playlists/${id}`, {
//       params: otherParams,
//     });
//   };

//  const fetchMyPlaylists = (params:any) => httpClient.get('/playlists', { params });

// const submitPodcast = (params:any) => _post('/podcasts/submit', params);

//  const deletePodcast = (params:any) => {
//     const { id, reason } = params;
//     return httpClient.delete(`/podcasts/${id}?reason=${reason || ''}`);
//   };

//   return {
//       search
//   };
// };

// module.exports = {
//   Client,
// };
