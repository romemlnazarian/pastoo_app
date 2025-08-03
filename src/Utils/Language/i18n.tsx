import React, { useEffect } from 'react';
import { store } from '../../Redux/store/Store';
const lang = store.getState()['Lang'].Language;
interface obj {
  setLanguage: any;
  welcome: string;
  enter_code: string;
  confirm: string;
  enter_phone: string;
  signIn: string;
  signIndis: string;
  otp: string;
  changenumber: string;
  expirationcode: string;
  resendcode: string;
  business: string;
  findjob: string;
  cv: string;
  business_name: string;
  business_name_fa: string;
  business_name_en: string;
  favorite: string;
  market: string;
  myadv: string;
  chat: string;
  adv: string;
  search: string;
  advanced_search: string;
  locaton: string;
  company: string;
  cooperation: string;
  ordering: string;
  sallery: string;
  timework: string;
  Benefits: string;
  ad_date: string;
  aboutjob: string;
  aboutcompany: string;
  disjob: string;
  age: string;
  gender: string;
  work_experience: string;
  skills: string;
  company_rules: string;
  Similar_jobs: string;
  send_resume: string;
  jobcategory: string;
  advanced_search_title: string;
  jobtitle: string;
  state: string;
  free_ad: string;
  filter: string;
  district: string;
  km: string;
  price_range: string;
  destination: string;
  Enter_your_information: string;
  ad_title: string;
  ad_category: string;
  ad_image: string;
  ad_price: string;
  ad_phone: string;
  address: string;
  discription: string;
  information_shop: string;
  category: string;
  country: string;
  rate: string;
  employment: string;
  send: string;
  send_message: string;
  default_message: string;
  similar_ads: string;
  rules: string;
  check_rules: string;
  notification: string;
  myads: string;
  statusok: string;
  statusnotok: string;
  Order_status: string;
  editads: string;
  deleteads: string;
  cancel: string;
  version: string;
  create_cv: string;
  camera: string;
  gallery: string;
  name_last: string;
  image: string;
  birth: string;
  email: string;
  study: string;
  degree: string;
  resoume_job: string;
  continue: string;
  details: string;
  information: string;
  experiences: string;
  edit: string;
  download: string;
  podcast: string;
  podcastlist: string;
  movie: string;
  register: string;
  send_sms: string;
  avenue: string;
  select: string;
  select_: string;
  men: string;
  women: string;
  my_credit: string;
  point: string;
  editProfile: string;
  profileSave: string;
  giftCode: string;
  back: string;
  add_comment: string;
  comments: string;
  cm: string;
  text: string;
  invitefriend: string;
  invitecode: string;
  awards: string;
  receive: string;
  history: string;
  receivecode: string;
  routing: string;
  clean: string;
  name: string;
  lastname: string;
  citics: string;
  feedback_title: string;
  aboutyou: string;
  year: string;
  ago: string;
  condition: string;
  request: string;
  phonecall: string;
  call: string;
  livescore: string;
  yourlocation: string;
  businessinfo: string;
  defaultOption: string;
  ageGroup: string;
  citydis: string;
  citydis2: string;
  citydis3: string;
  episodelist: string;
  episode: string;
  setting: string;
  selectlang: string;
  delete: string;
  received: string;
  terms: string;
  aboutus: string;
  loading: string;
  favoritebusiness: string;
  favoritebusinessdelete: string;
  addprofile: string;
  new: string;
  asnew: string;
  minute: string;
  AddJobs: string;
  resumetime: string;
  seetBusiness: string;
  day: string;
  createBusiness: string;
  job_title: string;
  logout: string;
  add_description: string;
  enter_add_description: string;
  createads: string;
  add_location: string;
  optional: string;
  more: string;
  unknown: string;
  successcomment: string;
  deleteAcount: string;
  exit: string;
  business_create_dis: string;
  add_logo: string;
  placehold_comment: string;
  comment_question: string;
  your_comment: string;
  cerate_new_comment: string;
  starting_time: string;
  ending_time: string;
  further_information: string;
  description_text: string;
  site: string;
  linkedin: string;
  instagram: string;
  telegram: string;
  manager: string;
  staff: string;
  abn: string;
  acn: string;
  title: string;
  full_time: string;
  part_time: string;
  hourly: string;
  Language_level: string;
  companyrules: string;
  daily: string;
  monthly: string;
  yearly: string;
  weekly: string;
  advantages: string;
  invite_points: string;
  //--------------------------------------ERROR------------------------------//
  error: string;
  enter_phone_error: string;
  enter_phone_length: string;
  enter_interest_error: string;
  enter_code_error: string;
  enter_code_faild_msg: string;
  check_error: string;
  field: string;
  try: string;
  server_error: string;
  server: string;
  info: string;
  erorsearchbusiness: string;
  success: string;
  rankeror: string;
  no_ads: string;
  imageEror: string;
  logo: string;
  enter_text: string;
  no_business: string;
  no_job: string;
  invalidcode: string;
  requirefield: string;
  persion_name_reg: string;
  persion_company_name_reg: string;
  english_name_reg: string;
  english_Company_name_reg: string
  persion_address_reg: string;
  english_address_reg: string;
  address_reg: string;
  persion_discriotion_reg: string;
  english_discription_reg: string;
  enter_abn_length: string;
  discription_eror: string;
  select_age_group: string;
  select_state: string;
  select_city: string;
  select_category: string;
  select_condition: string;
  price_reg: string;
  referral_not_found: string;
  title_en: string;
  title_fa: string;
  //--------------------------------------BottomTab------------------------------//
  News: string;
  Discover: string;
  Chat: string;
  Profile: string;
  faveTitle: string;
  Home: string;
}

import LocalizedStrings from 'react-native-localization';

// CommonJS syntax
// let LocalizedStrings  = require ('react-native-localization');

export let Language: obj = new LocalizedStrings({
  en: {
    welcome: 'Welcome',
    enter_code: 'Please enter the code from the SMS',
    confirm: 'Continue',
    enter_phone: '4** *** ***',
    signIn: 'Signup or Signin',
    otp: 'Verification Code',
    changenumber: '(Change number)',
    expirationcode: 'Expiring in',
    resendcode: 'Resend',
    faveTitle: 'Choose your interests',
    business: 'Business',
    createBusiness: 'Free business Ad',
    seetBusiness: 'visit the site',
    findjob: 'Job Seek',
    business_name: "Business Name",
    business_name_en: "Business Name",
    business_name_fa: "کسب و کار",
    cv: 'CV',
    favorite: 'Favourites',
    market: 'Marketplace',
    myadv: 'My Ads',
    chat: 'Chat',
    adv: 'Bookmarks',
    search: 'Search',
    advanced_search: 'Advanced Search',
    locaton: 'Location',
    company: 'Company',
    cooperation: 'Cooperation',
    ordering: 'Sort',
    sallery: 'Salary',
    timework: 'Working Hours',
    Benefits: 'Benefits',
    ad_date: 'Ad publish date',
    aboutjob: 'About Job',
    aboutcompany: 'About Company',
    disjob: 'Discription',
    age: 'Age group',
    gender: 'Gender',
    work_experience: 'Work Experience',
    skills: 'Skills',
    company_rules: 'Company Rules',
    Similar_jobs: 'Similar Jobs',
    send_resume: 'Send Resume',
    jobcategory: 'Job Category',
    advanced_search_title: 'Search for the job you want',
    jobtitle: 'Job Category',
    job_title: 'Title',
    state: 'State/Province',
    add_location: 'Adds location',
    add_description: 'Ads Description',
    enter_add_description: 'Enter Ads Description',
    free_ad: 'create a free Ad',
    filter: 'Filter',
    district: 'City/District',
    km: 'Km',
    price_range: 'Price Range',
    destination: 'Destination',
    Enter_your_information: 'Enter your information',
    ad_title: 'Title',
    ad_category: 'Category',
    ad_image: 'Add Image',
    ad_phone: 'Phone',
    address: 'Address',
    discription: 'Discription',
    information_shop: 'Information',
    category: 'Category',
    country: 'Country',
    rate: 'Rate',
    employment: 'Free Job Ad',
    send: 'Send',
    send_message: 'Send Message',
    default_message: 'Hello, is it still available?',
    similar_ads: 'Similar ads',
    rules: 'Terms and Conditions',
    check_rules: 'I accept the rules',
    notification: 'Notification',
    myads: 'My Ads',
    Order_status: 'Order status',
    statusok: 'Confirm',
    statusnotok: 'Waiting',
    editads: 'Edit',
    deleteads: 'Delete',
    createads: 'create ',
    cancel: 'Cancel',
    version: 'version',
    create_cv: 'Create CV',
    camera: 'Camera',
    gallery: 'Gallery',
    name_last: 'Name and LastName',
    image: 'Image',
    birth: 'Birth',
    email: 'Email',
    study: 'Study',
    degree: 'Degree ',
    resoume_job: 'Resume Job',
    continue: 'Continue',
    details: 'Details',
    information: 'Information',
    experiences: 'Experiences',
    edit: 'Edit',
    download: 'Download',
    podcast: 'Podcast',
    podcastlist: 'Podcast list',
    movie: 'Movie',
    register: 'Register',
    send_sms: 'A new code was sent',
    avenue: 'Insert your avenue',
    select: 'Select',
    select_: 'Select',
    men: 'Male',
    women: 'Female',
    try: 'Try again',
    my_credit: 'My points',
    point: 'points',
    editProfile: 'Edit Profile',
    profileSave: 'Save',
    giftCode: ' Referral Code',
    optional: 'optional',
    back: 'Back',
    add_comment: 'Add Comment',
    your_comment: 'Your Comment',
    comment_question: 'How many points do you give to the business',
    cerate_new_comment: 'Add comment',
    placehold_comment: 'Create your comment for other people',
    comments: 'Comments',
    cm: 'Comment',
    text: 'Text',
    invitefriend: 'Invite Friends',
    invitecode: 'Invite Code',
    awards: 'Awards',
    receive: 'Receive prizes',
    history: 'History',
    receivecode: 'Receive Code',
    success: 'Successfully submitted',
    routing: 'Navigate',
    clean: 'Clean',
    name: 'First Name',
    lastname: 'Last Name',
    citics: 'Feedback',
    feedback_title: 'Please provide your feedback',
    aboutyou: 'About You',
    year: 'year',
    ago: 'ago',
    condition: 'Condition',
    request: 'Your request has been processed successfully',
    phonecall: 'Phone Call',
    call: 'Call',
    livescore: 'Live Sport',
    ad_price: 'Price',
    no_image: 'No Images',
    yourlocation: 'Spatial distance to you',
    businessinfo: 'Business Info',
    more: 'More',
    defaultOption: 'Default Option',
    ageGroup: 'Age Group',
    citydis: 'if your neighborhood is not in the list',
    citydis2: 'click the',
    citydis3: 'More button',
    episodelist: 'Episode List',
    episode: 'Episode',
    setting: 'Settings',
    selectlang: 'Select Language',
    delete: 'Delete account',
    received: 'Received',
    terms: 'Terms and Conditions',
    aboutus: 'About Us',
    loading: 'Please Wait',
    favoritebusiness: 'Saved',
    favoritebusinessdelete: 'Deleted',
    deleteAcount: 'All your data will be deleted! Are you sure?',
    addprofile: 'Your profile was updated',
    new: 'New',
    asnew: 'Used (as new)',
    minute: 'min',
    AddJobs: 'Ad a job',
    exit: 'Exit',
    unknown: 'User',
    successcomment: 'Comment saved successfully',
    resumetime: 'Expired',
    day: 'Day',
    business_create_dis:
      'Categorize your activity, define your business carefully. Users view your business by category in the Pastoo app',
    add_logo: 'Add Logo',
    starting_time: 'Start Time',
    ending_time: 'Finish Time',
    further_information: 'Further Information',
    description_text:
      'Your description will make users familiar with your business services',
    site: 'Site',
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
    telegram: 'Telegram',
    manager: 'Manager',
    abn: 'Abn',
    acn: 'Acn',
    logo: 'Enter the logo',
    title: 'Title',
    full_time: 'Full time',
    part_time: 'Part time',
    hourly: 'Hourly',
    Language_level: 'Language level',
    companyrules: 'Company rules',
    daily: 'Daily',
    monthly: 'Monthly',
    yearly: 'yearly',
    weekly: 'Weekly',
    advantages: 'Advantages',
    invite_points: 'Earn 10 points by successfully referring your friends!',
    title_en: "Title",
    title_fa: "عنوان",
    //---------------,-----------------------ERROR------------------------------//
    error: 'Error',
    enter_phone_error: 'Mobile number is invalid',
    enter_phone_length: 'Wrong phone number',
    enter_interest_error: 'Please select at least one category',
    enter_code_error: 'Please enter your code number',
    enter_code_faild_msg: 'Error: Invlalid code!',
    signIndis: 'Please enter your mobile number',
    check_error: 'Please confirm the rules',
    field: 'Please fill in the blanks',
    server_error: 'Server Error',
    server: 'Please try again',
    info: 'Warning',
    erorsearchbusiness: 'No Found',
    rankeror: 'Set the rank',
    no_ads: 'No Ads Found',
    imageEror: 'Please upload at least two image',
    networkError: 'You are offline ! Check your internet connection',
    networkErrorTitle: 'Looks like you are offline!',
    networkErrorText: 'You ll see more ideas when you are back on the internet',
    enter_text: 'Please enter your feedback!',
    invalidcode: 'Invlalid code!',
    no_business: 'No Business found',
    no_job: 'No Job found',
    staff: 'staff',
    requirefield: 'Please fill in the require fields',
    persion_name_reg: 'Please enter the name in Persian',
    persion_company_name_reg: 'Please enter the Company name in Persian',
    english_name_reg: 'Please enter the name in English',
    english_Company_name_reg: 'Please enter the Company name in English',
    enter_abn_length: 'Wrong abn number',
    persion_address_reg: 'Please enter the Address in Persian',
    english_address_reg: 'Please enter the Address in English',
    address_reg: 'Please enter the Address',
    persion_discriotion_reg: 'Please enter the Discription in Persian',
    english_discription_reg: 'Please enter the Discription in English',
    discription_eror: 'Please enter one of the descriptions',
    select_age_group: 'Please select your age group',
    select_state: 'Please select your state',
    select_city: 'Please select your city',
    select_category: 'Please select your category',
    select_condition: 'Please select your condition',
    price_reg: 'Please enter your price',
    referral_not_found: 'Opse! the referral not found.',
    //--------------------------------------BottomTab------------------------------//
    News: 'News',
    Discover: 'Discover',
    Chat: 'Chat',
    Profile: 'Profile',
    Home: 'Home',
    //--------------------------------------ModalText------------------------------//
    logout: 'Are you sure you want to log out?',
    yes: 'Yes',
    no: 'No',
  },

  fa: {
    welcome: 'خوش آمدید',
    enter_code: 'لطفا کد پیامک شده را وارد نمایید',
    confirm: 'ادامه',
    enter_phone: '431 ** **',
    signIn: 'ایجاد/ورود حساب کاربری',
    otp: 'کد احراز هویت',
    changenumber: '( تغییر شماره )',
    expirationcode: 'زمان انقضای کد ',
    resendcode: 'ارسال مجدد',
    faveTitle: 'موارد مورد علاقه خود را انتخاب کنید',
    business: 'کسب و کار',
    createBusiness: 'ثبت کسب و کار',
    seetBusiness: 'مشاهده سایت',
    findjob: 'کاریابی',
    cv: 'رزومه ساز',
    business_name: "نام کسب و کار",
    business_name_en: "Business Name",
    business_name_fa: "کسب و کار",
    favorite: 'مورد علاقه ها',
    market: 'بازارچه',
    myadv: 'آگهی های من',
    chat: 'چت',
    adv: 'آگهی های نشان شده',
    search: 'جستجو',
    advanced_search: 'جستجو پیشرفته',
    locaton: 'موقعیت مکانی',
    company: 'شرکت',
    cooperation: 'نوع همکاری',
    ordering: 'مرتب سازی',
    sallery: 'حقوق ماهیانه',
    timework: 'ساعت کاری',
    Benefits: 'مزایای همکاری',
    ad_date: 'تاریخ  انتشار آگهی',
    aboutjob: 'درباره شغل',
    aboutcompany: 'درباره شرکت',
    disjob: 'شرح وظایف',
    age: 'سن',
    gender: 'جنسیت',
    work_experience: 'سابقه کاری',
    skills: 'نرم افزار و مهارت ها ',
    company_rules: 'قوانین و مقررات',
    Similar_jobs: 'موقعیت شغلی های مشابه',
    send_resume: 'ارسال رزومه',
    jobcategory: 'عنوان شغلی',
    advanced_search_title: 'شغل مورد نظر خود را جستجو کنید',
    jobtitle: 'گروه شغلی',
    job_title: 'عنوان شغلی و مهارت',
    state: 'ایالت/استان',
    add_location: 'اطلاعات مکانی آگهی',
    add_description: 'توضیحات آگهی',
    enter_add_description: 'توضیحات آگهی مورد نظر خود را بنویسید',
    free_ad: 'ثبت آگهی رایگان',
    filter: 'فیلتر',
    district: 'شهر/منطقه',
    km: 'کیلومتر',
    price_range: 'بازه ی قیمتی',
    destination: 'فاصله ی مکانی تا شما',
    Enter_your_information: 'اطلاعات آگهی خود را با دقت وارد کنید',
    ad_title: 'عنوان آگهی',
    ad_category: 'دسته بندی آگهی',
    ad_image: 'عکس آگهی',
    ad_price: 'قیمت',
    ad_phone: 'شماره تماس',
    address: 'آدرس',
    discription: 'توضیحات',
    information_shop: 'اطلاعات فروشگاه',
    category: 'دسته بندی',
    country: 'کشور',
    rate: 'امتیاز',
    employment: ' استخدام نیرو',
    send: 'ارسال',
    send_message: 'ارسال پیام به آگهی دهنده',
    default_message: 'سلام، آیا هنوز موجود است ؟',
    similar_ads: 'آگهی های مشابه',
    rules: 'قوانین و مقررات',
    check_rules: 'تمامی شرایط و قوانین کاربری ویژه را می پذیرم',
    notification: 'اعلانات',
    myads: 'آگهی های من',
    Order_status: 'وضعیت سفارش',
    statusok: 'تایید شده',
    statusnotok: 'در انتظار تایید',
    editads: 'ویرایش آگهی',
    deleteads: 'حذف آگهی',
    createads: 'ثبت آگهی',
    cancel: 'انصراف',
    version: 'نسخه',
    create_cv: 'فرم رزومه ساز',
    camera: 'انتخاب از دوربین',
    gallery: 'انتخاب از گالری',
    name_last: 'نام و نام خانوادگی',
    image: 'عکس',
    birth: 'تاریخ تولد',
    email: 'ایمیل',
    study: 'رشته تحصیلی',
    degree: 'مدرک تحصیلی',
    resoume_job: 'سوابق کاری',
    continue: 'ادامه',
    details: 'مشاهده جزییات',
    information: 'اطلاعات عمومی',
    experiences: 'سوابق کاری',
    edit: 'ویرایش',
    download: 'دانلود',
    podcast: 'پادکست',
    podcastlist: 'لیست پادکست',
    movie: 'لیست ویدیوها',
    register: 'ثبت نام',
    send_sms: 'لطفا موبایل خود را چک کنید',
    avenue: 'لطفا محله خود را بنویسید',
    select: 'انتخاب کنید',
    select_: 'انتخاب',
    men: 'مرد',
    women: 'زن',
    try: 'دوباره سعی کنید',
    my_credit: 'اعتبار من',
    point: 'امتیاز',
    editProfile: 'اطلاعات کاربری',
    profileSave: 'ثبت تغییرات',
    giftCode: 'کد معرف خودرا وارد کنید',
    optional: 'اختیاری',
    back: 'بازگشت',
    add_comment: 'افزودن نظر',
    your_comment: 'نظر شما',
    comment_question: 'به کسب و کار مورد نظر، چند امتیاز می دهید؟',
    cerate_new_comment: 'ثبت نظر و امتیاز',
    placehold_comment: 'نظر خود را برای سایر کاربران بنویسید',
    comments: 'نظرات کاربران',
    cm: 'نظر',
    text: 'نوشتن',
    invitefriend: 'معرفی دوستان',
    invitecode: 'کد معرفی به دوستان',
    awards: 'جوایز پستو',
    receive: 'جایزه های دریافتی',
    history: 'تاریخ امتیاز',
    receivecode: 'دریافت کد تخفیف',
    success: 'با موفقیت انجام شد',
    routing: 'مسیریابی',
    clean: 'بستن',
    name: 'نام',
    lastname: 'نام خانوادگی',
    citics: 'انتقادات و پیشنهادات',
    feedback_title: 'لطفا انتقادات و پیشنهادات خود را درباره پستو بنویسید',
    aboutyou: 'درباره شما',
    year: 'سال',
    ago: 'پیش',
    condition: 'وضعیت',
    request: 'درخواست شما با موفقیت ثبت گردید',
    phonecall: 'زنگ بزن',
    call: 'تماس',
    livescore: 'پخش زنده',
    no_image: 'فاقد عکس',
    yourlocation: 'فاصله ی مکانی تا شما',
    businessinfo: 'اطلاعات مکانی کسب و کار',
    more: 'بیشتر',
    defaultOption: 'گزینه ها پیش فرض هستند',
    ageGroup: 'گروه سنی',
    citydis: 'اگر محله شما در لیست موجود نیست دکمه',
    citydis2: 'را بزنید',
    citydis3: 'بیشتر',
    episodelist: 'لیست قسمت ها',
    episode: 'قسمت',
    setting: 'تنظیمات',
    selectlang: 'انتخاب زبان',
    delete: ' حذف کاربری',
    received: 'دریافت',
    terms: 'شرایط و قوانین استفاده',
    aboutus: 'درباره ما',
    loading: 'لطفا صبر کنید',
    favoritebusiness: 'صفحه مورد علاقه شما ذخیره شد',
    favoritebusinessdelete: 'صفحه مورد علاقه شما پاک شد',
    deleteAcount: 'آیا مطمئن هستید که می خواهید حساب کاربری را حذف کنید؟',
    addprofile: 'حساب کاربری شما به روز رسانی شد',
    new: 'نو',
    asnew: 'در حد نو',
    minute: 'دقیقه',
    AddJobs: 'ثبت آگهی استخدام',
    exit: 'خروج',
    unknown: 'کاربر',
    successcomment: 'نظر شما با موفقیت ثبت شد',
    resumetime: 'زمان ارسال رزومه',
    day: 'روز',
    business_create_dis:
      'دسته بندی فعالیت، کسب و کار خود را به دقت مشخص کنید. کاربران در اپ پستو بر اساس دسته بندی کسب و کار شما را مشاهده می کنند',
    add_logo: 'افزودن لوگو',
    starting_time: 'ساعت شروع',
    ending_time: 'ساعت پایان',
    further_information: 'اطلاعات تکمیلی',
    description_text:
      'توضیحات شما باعث می شود تا کاربران، با خدمات کسب و کار شما آشنا شوند',
    site: 'سایت',
    linkedin: 'لینکدین',
    instagram: 'اینستاگرام',
    telegram: 'تلگرام',
    manager: 'نام مدیر',
    staff: 'تعداد پرسنل',
    abn: 'Abn',
    acn: 'Acn',
    logo: 'لطفا لوگو را آپلود کنید',
    title: 'عنوان',
    full_time: 'تمام وقت',
    part_time: 'پاره وقت',
    hourly: 'Hourly',
    Language_level: 'سطح زبان',
    companyrules: ' قوانین شرکت',
    daily: 'روزانه',
    monthly: 'ماهیانه',
    yearly: 'سالیانه',
    weekly: 'هفتگی',
    advantages: 'مزایا',
    invite_points: 'با دعوت از دوستان خود به اپلیکیشن پستو، 10 امتیاز هدیه بگیرید',
    title_en: "Title",
    title_fa: "عنوان",
    //---------------,-----------------------ERROR------------------------------//
    error: 'خطا',
    enter_phone_error: 'شماره موبایل خود را وارد کنید',
    enter_phone_length: 'شماره تلفن اشتباه است',
    enter_interest_error: 'لطفا حداقل یک م.رد را انتخاب کنید',
    enter_code_error: 'کد را وارد کنید',
    enter_code_faild_msg: 'کد نامتبراست',
    signIndis: 'شماره موبایل خود را وارد کنید',
    check_error: 'لطفا قوانین را تایید کنید',
    field: 'لطفا تمامی موارد پر شود',
    server_error: 'خطا سرور ',
    server: 'دوباره تلاش کنید',
    info: 'اخطار',
    erorsearchbusiness: 'کسب و کار یافت نشد',
    rankeror: 'امتیاز را وارد کنید',
    no_ads: 'آگهی یافت نشد',
    imageEror: 'لطفا حداقل دو تا عکس آپلود کنید',
    networkError: 'شما آفلاین هستید ! ارتباط اینترنت خود را بررسی کنید',
    networkErrorTitle: 'به نظر می رسد آفلاین هستید!',
    networkErrorText:
      'وقتی دوباره به اینترنت برگشتید، ایده های بیشتری خواهید دید',
    enter_text: 'لطفا داخل کادر را پر کنید',
    invalidcode: 'کد اشتباه است',
    no_business: 'کسب و کاری یافت نشد',
    no_job: 'کاریابی یافت نشد',
    requirefield: 'لطفا فیلد های مهم را پر کنید',
    persion_name_reg: 'لطفا نام را فارسی وارد کنید',
    persion_company_name_reg: 'لطفا نام شرکت را فارسی وارد کنید',
    english_name_reg: 'لطفا نام را انگلیسی وارد کنید',
    english_Company_name_reg: 'لطفا نام شرکت را انگلیسی وارد کنید',
    enter_abn_length: 'شماره abn اشتباه است',
    persion_address_reg: 'لطفا ادرس را فارسی وارد کنید',
    english_address_reg: 'لطفا ادرس را انگلیسی وارد کنید',
    address_reg: 'لطفا ادرس را وارد کنید',
    persion_discriotion_reg: 'لطفا توضیحات را فارسی وارد کنید',
    english_discription_reg: 'لطفا توضیحات را انگلیسی وارد کنید',
    discription_eror: 'لطفا یکی از توضیحات را وارد کنید',
    select_age_group: 'لطفا گروه سنی خود را انتخاب کنید',
    select_state: 'لطفا استان محل زندگی خود را انتخاب کنید',
    select_city: 'لطفا شهر محل زندگی خود را انتخاب کنید',
    select_category: 'لطفا دسته بندی را انتخاب کنید',
    select_condition: 'لطفا وضعیت را انتخاب کنید',
    price_reg: 'لطفا قیمت را انتخاب کنید',
    referral_not_found: 'کد معرف وارد شده معتبر نمی باشد',
    //--------------------------------------BottomTab------------------------------//
    News: 'اخبار',
    Discover: 'گشت و گذار',
    Chat: 'چت',
    Profile: 'پروفایل',
    Home: 'خانه',
    //--------------------------------------ModalText------------------------------//
    logout: ' آیا مطمئن هستید که میخواهید از  حساب کاربری خود خارج شوید؟',
    yes: 'بله',
    no: 'خیر',
  },
});
