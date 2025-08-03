interface RouteObj {
    ws: string
    root: string
    elasticSearchHost: string
    getRegCode: string
    verifyRegCode: string
    list_lang: string
    list_city: string
    list_state: string
    list_AgeGroup: string
    list_interest: string
    mobile_register: string
    mobile_register_interest: string
    list_ads: string
    list_business_categories: string
    getSearchToken: string
    businessSearch: string
    url_create_business: string
    businessRank: string
    business_comment: string
    jobsSearch: string
    url_create_job: string
    jobs_type_ooperation: string
    marketplaceSearch: string
    marketplace_categories: string
    marketplace_policy: string
    marketplace_register: string
    marketplace_register_image: string
    marketplace_register_category: string
    podcast_gettoken: string
    podchaser_root: string
    imagekit_endpoint: string
    getImagekitToken: string
    podcastroot: string
    search_podcast: string
    best_podcast: string
    user_profile: string
    user_credit_history: string
    get_offer: string
    get_global_settings: string
    mobile_policy: string
    mobile_about_pastoo: string
    user_criticism: string
    user_ads: string
    user_favorite: string
    user_referral: string
    user: string
    marketplace_edit: string
    marketplace: string
    marketplace_image: string
    marketplace_register_category_array: string
    marketplace_register_image_array: string
    business: string
    business_category: string
    business_category_array: string
    business_image_array: string
    business_image: string
    jobs: string
}
export const Route: RouteObj = {
    ws: 'wss://inyfaamsjb.execute-api.ap-southeast-2.amazonaws.com/tester',
    root: 'https://783z2sz2me.execute-api.ap-southeast-2.amazonaws.com/',
    podcastroot: 'https://listen-api.listennotes.com/api/v2',
    elasticSearchHost: 'search-pastoo-2-f7gr4nhnyrn2cniqjkxzqe3ncm.ap-southeast-2.es.amazonaws.com',
    getRegCode: 'getRegCode',
    verifyRegCode: 'verifyRegCode',
    list_lang: 'list/lang',
    list_city: 'list/city/',
    list_state: 'list/state/',
    list_AgeGroup: 'list/AgeGroup/',
    list_interest: 'list/interest/',
    //Mobile
    mobile_register: 'mobile/register/',
    mobile_register_interest: 'mobile/register/interest/',
    mobile_policy: 'mobile/policy/',
    mobile_about_pastoo: 'mobile/about/',
    //List
    list_ads: 'list/ads/',
    list_business_categories: 'list/business/categories/',

    getSearchToken: 'getSearchToken',


    //elastic querry route
    //Business
    businessSearch: '/business/_search',
    url_create_business: 'url/CreateBusiness/',
    business_comment: "business/comment/",
    businessRank: 'business/rank',
    business: 'business',
    business_category: "business/category/",
    business_category_array: "business/category/array/",
    business_image_array: "business/image/array/",
    business_image: "business/image/",

    //Jobs 
    jobs: 'jobs',
    jobsSearch: '/jobs/_search',
    url_create_job: 'url/CreateJob/',
    jobs_type_ooperation: 'jobs/TypeCooperation/',

    //marketplace
    marketplaceSearch: "/marketplace/_search",
    marketplace_categories: "marketplace/categories/",
    marketplace_policy: "marketplace/policy/",
    marketplace_register: "marketplace/register",
    marketplace_edit: "marketplace/edit/",
    marketplace: "marketplace",
    marketplace_register_image: "marketplace/register/image",
    marketplace_register_image_array: "marketplace/register/image/array",
    marketplace_register_category: "marketplace/register/category",
    marketplace_register_category_array: "marketplace/register/category/array",
    marketplace_image: "marketplace/image",

    //Podcast
    podchaser_root: "https://api.podchaser.com/graphql",
    podcast_gettoken: "podcast/gettoken",
    search_podcast: '/search',
    best_podcast: '/best_podcasts',
    //Image kit
    imagekit_endpoint: "https://ik.imagekit.io/hdpdsfk4vfd",
    getImagekitToken: "getImagekitToken",
    //User
    user_profile: "user/profile",
    user_credit_history: "user/credit/history",
    user_criticism: "user/criticism",
    user_ads: "user/ads",
    user_favorite: "user/favorite",
    user_referral: "/user/referral/",
    user: "/user",

    //Offer
    get_offer: "offer/",

    //Global Settings
    get_global_settings: "GlobalSettings"
}
