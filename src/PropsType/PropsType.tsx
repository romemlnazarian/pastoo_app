import { ViewStyle } from 'react-native';

//___________________________ Basic interface
export interface BasePAS {
  id?: number;
  name: string;
  label: string;
}
export interface BaseLocalizationPAS {
  name: string;
  en: string;
  fa: string;
}
export interface BaseLocalizationElstic {
  M: {
    en: { S: string };
    fa: { S: string };
  };
}

// __________________________ UI props
export interface custombtnProps {
  title: string;
  btnstyle?: any;
  titleStyle?: any;
  onClick: any;
  lenghtitem?: number;
  icon?: any;
  active?: boolean;
  iconStyle?: any;
}
export interface SliderProps {
  sliderStyles?: any;
  auto?: boolean;
  images: string[];
}
export interface PicherProps {
  Title?: string;
  name?: string;
  title?: string;
  list?: any[];
  value?: string;
  type?: string;
  onClose?: any;
  width: number | string;
  btnstyle?: ViewStyle;
  marginTop?: number;
  disable?: boolean;
  showdefaultOption?: boolean;
  containerStyle?: any;
  coloricon: string;
  select: string;
  titlecolor: string;
  icon: string;
}
export interface objPickerProps extends BasePAS { }
export interface HomeObj {
  id: string;
  title: string;
  img: any;
  route: () => void;
}
export interface RecruitmentModalProps {
  title: string;
  icon: any;
  desc: string;
  success: boolean;
  lang: string;
  buttonTitle?: string;
  onclick: () => void;
  onclickModal: () => void;
}
export interface objectinput {
  id: string;
  name_fa: string;
  name: string;
  manager: string;
  staff: string;
  phone: string;
  address: string;
  abn: string;
  acn: string;
  state: string;
  state_fa: string;
  city: string;
  city_fa: string;
  category: string;
  discription: string;
  discription_fa: string;
  lat: string;
  lng: string;

}
export interface objectinputjob {
  id: string;
  title_fa: string;
  title: string;
  coop: string;
  category: string;
  salary: string;
  langlevel: string;
  workexperience: string;
  aboutjob: string;
  price: string;
}
export interface sotioalinput {
  email: string;
  site: string;
  linkdin: string;
  instagram: string;
  telegram: string;
}
// __________________________ General props
export interface successProps {
  act: string;
  status: string;
  statusCode: number;
}
export interface erorCallbackPrors {
  data: any;
  data_count: number;
  act: string;
  status: string;
  statusCode: number;
}
export interface genderProps extends BasePAS { }
export interface ageProps extends BasePAS { }
export interface stateProps extends BasePAS {
  rank: number;
  country: string;
  language: string;
}
export interface cityProps extends BasePAS {
  state: string;
  rank: number;
  language: string;
}
export interface citicsProps {
  onClick: () => void;
  comentbtn: (data: string) => void;
  comentSobmit: () => void;
}
export interface commentProps {
  onClick: () => void;
  ratebtn: (data: number) => void;
  comentbtn: (data: string) => void;
  comentSobmit: () => void;
}
export interface offer_type {
  referral: language_base,
  marketplce: language_base,
  business: language_base
}
export interface GLobalProps {
  global: {
    version: number | 0.1,
    countries: language_base[],
    countries_mobile: languages[],
    languages: language_base[],
    languages_mobile: languages[],
  },
  const: {
    age_groups: languages[],
    offer_type: offer_type,
    type_cooperation: language_base[],
    type_cooperation_mobile: languages[],
    user_type: string[],
    gender: language_base[],
    gender_mobile: languages[],
    lang_level_mobile: languages[],
    work_experience: languages[],
    market_condition_mobile: languages[]
  }
}
export interface FurtherinfoProps {
  company_name: string;
  company_english_name: string;
  state: string;
  state_fa: string;
  city: string;
  city_fa: string;
  // logo: [];
  about_company: string;
  email: string;
}
export interface conditionProps extends BaseLocalizationPAS {
  rank: number;
}
// __________________________ Auth props
export interface loginProps {
  user: string;
  phone: string;
  sms_code: number;
}
export interface verifyProps {
  user: string;
  secret: string;
}
export interface listAdsProps {
  image: string;
}
export interface searctokenProps {
  access_key: string;
  secret_key: string;
  session_token: string;
}
export interface imageuploadProps {
  expire: string;
  signature: string;
  token: string;
}

// __________________________ User props
export interface registerProps {
  act: string;
  status: string;
  statusCode: number;
}
export interface favoritesProps extends BasePAS {
  image_thumb: string;
  image: string;
  rank: number;
}
export interface favoritesRenderProps {
  item: favoritesProps;
  onClick(item: favoritesProps): void;
  dataid: string[];
  lang: string;
}
export interface user_interest {
  id: number;
  name: string;
}
export interface GetprofileProps {
  user: string;
  country: string;
  gender?: string;
  state: string;
  city: string;
  age: string;
  referral_code: string;
  user_interest: user_interest[] | undefined;
  user_type?: string;
}
export interface GetofferProps {
  id: number;
  policy: string;
  expire_date: number;
  status: string;
  address: string;
  offer_code: string;
  cost: number;
  image: string;
  description: string;
  lat: number;
  long: number;
  phone: number;
  title: string;
  type: string;
  language?: string;
  price?: number;
}
export interface CreditHistoryProps {
  id: number;
  credit: number;
  user: string;
  date: number;
  offer_name: string;
}
export interface MyAdsProps {
  business: [];
  jobs: [];
  marketplace: [];
}
export interface MyAdsEditProps {
  act: string;
  marketplaceId: string;
  status: string;
  statusCode: number;
}
export interface UserFavorites {
  business: Business[];
  job: Job[];
  marketplace: marketplace[];
  user: string;
}
// __________________________ Language props
export interface languageProps extends BaseLocalizationPAS {
  rank: string;
}
export interface language_base {
  rank?: number;
  name?: string;
  en: string;
  fa: string;
  direction?: string;
}
export interface languages extends BasePAS {
  language?: string
  rank: number;
}
export interface LanglevelProps extends BasePAS {
  language: string;
  rank: string;
}
// __________________________ Business props
export interface businessTabProps extends BasePAS {
  rank: number;
}

export interface BusinessElasticProps {
  _source: BusinessProps
}
export interface BusinessProps {
  id: { S: string };
  abn: { S: string };
  acn: { S: string };
  address: { S: string };
  name: BaseLocalizationElstic;
  category: { L: string[] };
  city: BaseLocalizationElstic;
  country: BaseLocalizationElstic;
  description: BaseLocalizationElstic;
  email: { S: string };
  fax: { S: string };
  lat: { S: number };
  long: { S: number };
  mobile: { S: string };
  phone: { S: string };
  rank: { N: number };
  reg_end: { S: string };
  reg_start: { S: string };
  status: { S: string };
  website: { S: string };
  state: BaseLocalizationElstic;
  user: { S: string };
  user_comment: { L: string[] };
  logo: { S: string };
  image: { L: [M: { fileId: { S: string }, thumbnailUrl: { S: string }, url: { S: string } }] };
}
export interface BusinessRenderProps {
  Direction: string;
  item: BusinessElasticProps;
  lang: string;
  onclick(item: BusinessElasticProps): void;
}
export interface BusinessCommentProps {
  Last_name: { S: string };
  avatar: { S: string };
  date_time: { N: string };
  name: { S: string };
  rank: { N: string };
  text: { S: string };
  user: { S: string };
  id: number;
}
export interface businessRankProps {
  rank: number;
  business_id: string;
  business_user: string;
}
export interface BusinessComment {
  user: string;
  name: string;
  Last_name: string;
  date_time: number;
  avatar: string;
  rank: number;
  text: string;
}
export interface Business {
  id: string;
  name: string;
  rank: number;
  state: string;
  city: string;
  image: string;
}
export interface adsbusinessProps extends Omit<Business, 'image'> {
  image: [];
  abn: string;
  acn: string;
  address: string;
  category: [];
  city_fa: string;
  country: string;
  country_fa: string;
  creation_date: string;
  description: string;
  description_fa: string;
  email: string;
  expiry_date: number;
  facebook: string;
  fax: string;
  length: number;
  instagram: string;
  lat: string;
  linkedin: string;
  logo: [{ url: string; thumbnailUrl: string }];
  long: string;
  manager: string;
  mobile: string;
  name_fa: string;
  phone: string;
  staff: string;
  state_fa: string;
  status: string;
  user: string;
  website: string;
}
// __________________________ Job props
export interface JobElasticProps {
  _source: JobProps
}
// TODO: check Database STC 
export interface JobProps {
  about_business: { M: { description: { S: string }; policy: { S: string }; }; };
  about_job: { M: { age_group: { S: string }; duties: { S: string }; level_language: { N: string }; skill: { SS: string[] }; work_experience: { N: string }; }; };
  address: { S: string };
  advantages: { S: string };
  business: { S: string };
  category: { SS: [] };
  city: { S: string };
  contact_email: { S: string };
  contact_fax: { S: string };
  contact_phone: { S: string };
  country: { S: string };
  creation_date: { S: string };
  expiry_date: { S: string };
  logo: {
    L: [
      {
        M: {
          url: {
            S: string
          }
        }
      }
    ]
  };
  pay: { N: string };
  state: { S: string };
  status: { S: string };
  title: { S: string };
  type_cooperation: { S: string };
  work_Hours: { S: string };
  id: { S: string };
  user: { S: string };
}
export interface findJobRenderProps {
  item: JobElasticProps;
  onClick: (data: JobProps) => void;
  Direction: string;
}
export interface AboutjobProps {
  item: {
    age_group: { S: string };
    duties: { S: string };
    level_language: { N: string };
    skills: { SS: [] };
    work_experience: { N: string };
  };
  lang: string;
}
export interface AboutcompanyProps {
  item: {
    description: { S: string };
    policy: { S: string };
  };
  lang: string;
}
export interface CooperationProps extends BasePAS {
  language: string;
  rank: number;
}
export interface Job {
  id: string;
  title: string;
  business: string;
  state: string;
  city: string;
  logo: string;
  type_cooperation: string;
}
export interface MyJobfavoriteProp extends Job { }
export interface WorkexperienceProps extends BasePAS {
  rank: string;
}
export interface adsjobProps extends Omit<Job, 'logo'> {
  logo: [{ url: string; thumbnailUrl: string }];
  about_business: string;
  about_job: string;
  advantages: string[];
  business_fa: string;
  category: string;
  city_fa: string;
  contact_email: string;
  country: string;
  creation_date: number;
  expiry_date: number;
  lang_level: string;
  pay: string;
  skills: string[];
  state_fa: string;
  status: string;
  title_fa: string;
  user: string;
}
// __________________________ Marketplace props
export interface marketTabProps extends BasePAS {

  rank: number;
  status: string;
}
export interface MarketplaceElasticProps {
  _source: MarketplaceProps
}
export interface MarketplaceProps {
  address: { S: string };
  category: { L: string[] };
  city: { S: string };
  condition: { S: string };
  country: { S: string };
  creation_date: { S: string };
  description: { S: string };
  expiry_date: { S: string };
  id: { S: string };
  image: { L: [M: { fileId: { S: string }, thumbnailUrl: { S: string }, url: { S: string } }] };
  lat: { N: number };
  long: { N: number };
  phone: { S: string };
  price: { S: string };
  state: { S: string };
  status: { S: string };
  title: { S: string };
  user: { S: string };
}
export interface marketTabRrenderProps {
  item: marketTabProps;
  changecolorid: number;
  onclick(item: marketTabProps): void;
}
export interface marketrenderProps {
  Direction: string;
  item: MarketplaceElasticProps;
  lang: string;
  onclick(item: MarketplaceElasticProps): void;
}
export interface marketregisterProps {
  marketplaceId: string;
}
export interface marketplace {
  id: string;
  title: string;
  city: string;
  state: string;
  image: string[];
  price: number;
  creation_date: number;
}
export interface MarketfavoriteProps extends Omit<marketplace, 'price' | 'image' | 'creation_date'> {
  price: string;
  creation_date: string;
  image: [{ S: string }];
}
export interface adsmarketplaceProps extends Omit<marketplace, 'image' | 'price'> {
  image: [{ thumbnailUrl: string; url: string }];
  price: string;
  address: string;
  category: string[];
  condition: string;
  country: string;
  description: string;
  expiry_date: number;
  lat: number;
  long: number;
  phone: string;
  status: string;
  user: string;
}
export interface marketplaceObjectProps {
  title: string;
  category: string[];
  condition: string;
  price: string;
  phone: string;
  state: string;
  state_fa: string;
  city: string;
  city_fa: string;
  discription: string;
  address: string;
  lat: string;
  lng: string;
}
// __________________________ Podcast props
export interface PodcastEpisodeListProps {
  lang: string;
  data: any;
  sobmitItem: (data: string) => void;
}
//__________________________ Notification

export interface NotificationData {
  type: string;
  title: string;
  summary: string;
  message: string;
}
export interface NotificationProps {
  action: string;
  date: number;
  data: NotificationData;
}