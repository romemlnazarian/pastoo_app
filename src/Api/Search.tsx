import aws4 from 'react-native-aws4';
import { Route } from './Route';
import { BusinessElasticProps, JobElasticProps, MarketplaceProps } from '../PropsType/PropsType'
export default class Search {
  secretkey: string;
  sesionToken: string;
  accessKey: string;
  constructor(secretkey: string, sesionToken: string, accessKey: string) {
    this.secretkey = secretkey;
    this.sesionToken = sesionToken;
    this.accessKey = accessKey;
  }

  async searchQuery(
    path: string,
    body: string,
    callback: (data: any) => void,
    errorcallback: (data: any) => void,
  ) {
    const credentials = {
      accessKeyId: this.accessKey,
      secretAccessKey: this.secretkey,
      sessionToken: this.sesionToken,
    };
    console.log('user token>>>', credentials);
    let opts = {
      method: 'POST',
      host: Route.elasticSearchHost,
      path: path,
      //    region: 'ap-southeast-2',
      headers: {
        'Content-Type': 'application/json',
      },
      body: body,
    };
    console.log('opts>> ', opts);
    aws4.sign(opts, credentials);
    console.log('sign opts>> ', opts);
    const url = 'https://' + opts.host + opts.path;
    fetch(url, opts).then(body => {
      body
        .json()
        .then(data => {
          console.log('Elastic Responce data=>>> ', data);
          try {
            if (data.message != undefined) {
              console.error('Elastic authentication >>> ', data.message);
              errorcallback(data);
            }
          } catch (e) { }
          try {
            const resObj = data.hits;
            const totalResult = resObj.total.value;
            if (totalResult > 0) {
              let results = resObj.hits;
              callback(results);
              return
            } else {
              callback(null);
              return
            }
          } catch (e) {
            callback(null);
          }
        })
        .catch(e => {
          console.error('Elastic Error >>>', e);
          errorcallback(e);
        });
    });
  }

  async searchBusiness(
    lang: string,
    value: string,
    callback: (data: BusinessElasticProps[]) => void,
    errorcallback: (data: any) => void,
  ) {
    const body = {
      "query": {
        "bool": {
          "must": [
            {
              "term": {
                "status.S": {
                  "value": "active"
                }
              }
            },
            {
              "bool": {
                "should": [
                  {
                    "multi_match": {
                      "query": value,
                      "type": "best_fields",
                      "fields": ["category.L.S", "name.M." + lang + ".S", "name.M." + lang + ".S._2gram", "name.M." + lang + ".S._3gram", "email.S"]
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    };
    console.log("search query >> ", JSON.stringify(body),);

    await this.searchQuery(
      Route.businessSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }
  async BusinessFilter(
    category: string = "",
    state: string = "",
    city: string = "",
    rank_min: number = -1,
    rank_max: number = -1,
    lat: number = -1,
    long: number = -1,
    callback: (data: any) => void,
    errorcallback: (data: any) => void,
  ) {
    const body = {
      query: {
        bool: {
          must: []
        }
      }
    };

    const term = {
      "term": {
        "status.S": {
          "value": "active"
        }
      }
    };
    body.query.bool.must.push(term);
    if (category != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": category,
                "type": "best_fields",
                "fields": ["category.L.S", "category_fa.L.S", "sub_category.L.S", "sub_category_fa.L.S"]
              }
            }

          ]
        }
      };
      body.query.bool.must.push(item);
    }
    if (state != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": state,
                "fields": ["state.S"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }
    if (city != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": city,
                "fields": ["city.S"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }
    if (rank_min != -1 && rank_max != -1) {
      const item = {
        "bool": {
          "must": [
            {
              "range": {
                "rank.N": {
                  "gte": rank_min,
                  "lte": rank_max
                }
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }
    console.log('search body', JSON.stringify(body))
    await this.searchQuery(
      Route.businessSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }
  async BusinessFilterById(
    id: string,
    callback: (data: any) => void,
    errorcallback: (data: any) => void,
  ) {
    const body = {
      query: {
        bool: {
          must: []
        }
      }
    };

    const term = {
      "term": {
        "status.S": {
          "value": "active"
        }
      }
    };
    body.query.bool.must.push(term);
    if (id != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": id,
                "fields": ["id.S"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    console.log('search body', JSON.stringify(body))
    await this.searchQuery(
      Route.businessSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }

  async searchJobs(
    lang: string,
    value: string,
    callback: (data: JobElasticProps[]) => void,
    errorcallback: (data: any) => void,
  ) {
    const body = {
      "query": {
        "bool": {
          "must": [
            {
              "bool": {
                "should": [
                  {
                    "multi_match": {
                      "query": value,
                      "type": "best_fields",
                      "fields": ["category.L.S", "business.M." + lang + ".S", "business.M." + lang + ".S._2gram", "business.M." + lang + ".S._3gram", "content_email.S", "content_fax.S", "content_phone.S", "title.M." + lang + ".S", "title.M." + lang + ".S._2gram", "title.M." + lang + ".S._3gram"]
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    };
    await this.searchQuery(
      Route.jobsSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }
  async JobsFilter(
    Title: string,
    Category: string,
    TypeCooperation: string,
    country: string,
    State: string,
    City: string,
    callback: (data: JobElasticProps[]) => void,
    errorcallback: (data: any) => void,
  ) {

    const body = {
      query: {
        bool: {
          must: []
        }
      }
    };

    if (Title != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": Title,
                "fields": ["title.S", "about_job.M.skill.SS"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (Category != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": Category,
                "fields": ["category_fa.SS", "category.SS"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (TypeCooperation != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": TypeCooperation,
                "fields": ["type_cooperation.S"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (country != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": country,
                "fields": ["country.S"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (State != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": State,
                "fields": ["state.S"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (City != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": City,
                "fields": ["city.S"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    await this.searchQuery(
      Route.jobsSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }
  async JobsFilterById(
    id: string,
    callback: (data: JobElasticProps[]) => void,
    errorcallback: (data: any) => void,
  ) {

    const body = {
      query: {
        bool: {
          must: []
        }
      }
    };

    if (id != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": id,
                "fields": ["id.S"],
                "type": "best_fields"
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    await this.searchQuery(
      Route.jobsSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }

  async searchMarketplace(
    value: string,
    callback: (data: any) => void,
    errorcallback: (data: any) => void,
  ) {
    const body = {
      "query": {
        "bool": {
          "must": [
            {
              "bool": {
                "should": [
                  {
                    "multi_match": {
                      "query": value,
                      "type": "best_fields",
                      "fields": ["title.S", "title.S._2gram", "title.S._3gram", "category.L.S"]
                    }
                  }
                ]
              }
            }
          ]
        }
      }
    };
    await this.searchQuery(
      Route.marketplaceSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }
  async MarketplaceFilter(
    price_min: number,
    price_max: number,
    is_free: boolean,
    country: string,
    state: string,
    city: string,
    lat_min: number,
    lat_max: number,
    long_min: number,
    long_max: number,
    callback: (data: any) => void,
    errorcallback: (data: any) => void,
  ) {

    const body = {
      query: {
        bool: {
          must: []
        }
      }
    };

    if (price_min != 0 && price_max != 0) {
      const item = {
        "bool": {
          "must": [
            {
              "range": {
                "price.N": {
                  "gte": price_min,
                  "lte": price_max
                }
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (is_free != false) {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": 0,
                "type": "best_fields",
                "fields": ["price.N"]
              }
            }

          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (country != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": country,
                "type": "best_fields",
                "fields": ["country.S"]
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (state != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": state,
                "type": "best_fields",
                "fields": ["state.S"]
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    if (city != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": city,
                "type": "best_fields",
                "fields": ["city.S"]
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }
    if (lat_min != 0 && long_min != 0 && lat_max != 0 && long_max != 0) {
      const item = {
        "bool": {
          "must": [
            {
              "range": {
                "lat.N": {
                  "gte": lat_min,
                  "lte": lat_max
                }
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
      const item1 = {
        "bool": {
          "must": [
            {
              "range": {
                "long.N": {
                  "gte": long_min,
                  "lte": long_max
                }
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item1);
    }
    await this.searchQuery(
      Route.marketplaceSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }
  async MarketplaceFilterById(
    id: string,
    callback: (data: MarketplaceProps[]) => void,
    errorcallback: (data: any) => void,
  ) {
    const body = {
      query: {
        bool: {
          must: []
        }
      }
    };

    if (id != "") {
      const item = {
        "bool": {
          "should": [
            {
              "multi_match": {
                "query": id,
                "type": "best_fields",
                "fields": ["id.S"]
              }
            }
          ]
        }
      };
      body.query.bool.must.push(item);
    }

    await this.searchQuery(
      Route.marketplaceSearch,
      JSON.stringify(body),
      callback,
      errorcallback,
    );
  }


}
