import Network from './Network';
import { Route } from './Route';
import {
  loginProps,
  verifyProps,
  languageProps,
  ageProps,
  stateProps,
  cityProps,
  registerProps,
  favoritesProps,
  listAdsProps,
  businessTabProps,
  searctokenProps,
  successProps,
  BusinessComment,
  CooperationProps,
  marketTabProps,
  marketregisterProps,
  imageuploadProps,
  GetprofileProps,
  GetofferProps,
  CreditHistoryProps,
  MyAdsProps,
  MyAdsEditProps,
  GLobalProps,
} from '../PropsType/PropsType';

interface ErrorObj {
  Error: string;
  ErrorCode: number;
  Message: string;
  Owner: string;
}

interface Interest {
  name: string;
  id: string;
}

export default class API {
  GetRegCode(
    UserName: string,
    callback: (data: loginProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    console.log("API in line 47 (GetRegCode) username >>", UserName);
    if (UserName == '' || UserName == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'UserName is invalid.',
        Owner: 'getRegCode API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.getRegCode,
      data => {
        console.log('Peyman Test >> ', 'getRegCode');
        console.log('Peyman getRegCode >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'getRegCode API',
          };
          errorcallback(error);
          return;
        }
        callback(data.response);
        return;
      },
      '',
      { user: UserName },
    );
  }

  VerifyRegCode(
    UserName: string,
    SMScode: string,
    callback: (data: verifyProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (UserName == '' || UserName == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'UserName is invalid.',
        Owner: 'VerifyRegCode API',
      };
      errorcallback(error);
      return;
    }
    if (SMScode == '' || SMScode == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'SMScode is invalid.',
        Owner: 'VerifyRegCode API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.verifyRegCode,
      data => {
        console.log('Send Request >> ', 'VerifyRegCode');
        console.log('Return VerifyRegCode Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'VerifyRegCode API',
          };
          console.error(error);
          errorcallback(error);
          return;
        } else {
          callback(data.response);
          return;
        }
      },
      '',
      {
        user: UserName,
        sms_code: SMScode,
      },
    );
  }

  ListLanguage(
    callback: (data: languageProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    const network = new Network(Route.root);
    network.GET(
      Route.list_lang,
      data => {
        console.warn('Send Request >> ', 'ListLanguage');
        console.log('Return ListLanguage Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'ListLanguage API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data.data);
        return;
      },
      '',
    );
  }

  ListState(
    lang: string,
    phone: string = '',
    country: string | undefined | null = '',
    callback: (data: stateProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'ListState API',
      };
      errorcallback(error);
      return;
    }
    if (
      (country == '' || country == undefined) &&
      (phone == '' || phone == undefined)
    ) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'country or phone is invalid.',
        Owner: 'ListState API',
      };
      errorcallback(error);
      return;
    }

    if (phone != '') {
      const network = new Network(Route.root);
      network.GET(
        Route.list_state + lang,
        data => {
          console.warn('Send Request >> ', 'ListState');
          console.log('Return ListState Data >> ', data);
          if (data.statusCode != 200) {
            const error: ErrorObj = {
              Error: 'Response From Server',
              ErrorCode: data.statusCode,
              Message: data?.Message ? data.Message : data.message,
              Owner: 'ListState API',
            };
            console.error(error);
            errorcallback(error);
            return;
          }
          for (let i = 0; i < data.data.length; i++) {
            data.data[i].id = i;
          }
          callback(data.data);
          return;
        },
        'phone=' + phone,
      );
    } else {
      const network = new Network(Route.root);
      network.GET(
        Route.list_state + lang,
        data => {
          console.warn('Send Request >> ', 'ListState');
          console.log('Return ListState Data >> ', data);
          if (data.statusCode != 200) {
            const error: ErrorObj = {
              Error: 'Response From Server',
              ErrorCode: data.statusCode,
              Message: data?.Message ? data.Message : data.message,
              Owner: 'ListState API',
            };
            console.error(error);
            errorcallback(error);
            return;
          }
          for (let i = 0; i < data.data.length; i++) {
            data.data[i].id = i;
          }
          callback(data.data);
          return;
        },
        'country=' + country,
      );
    }
  }

  ListCity(
    lang: string,
    state: string,
    callback: (data: cityProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'ListCity API',
      };
      errorcallback(error);
      return;
    }

    if (state == '' || state == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'ListCity API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.list_city + lang,
      data => {
        console.warn('Send Request >> ', 'ListCity');
        console.log('Return ListCity Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'ListCity API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        for (let i = 0; i < data.data.length; i++) {
          data.data[i].id = i;
        }
        callback(data.data);
        return;
      },
      'state=' + state,
    );
  }

  async ListAgeGroup(
    lang: string,
    callback: (data: ageProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'ListAgeGroup API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.list_AgeGroup + lang,
      data => {
        console.warn('Send Request >> ', 'ListAgeGroup');
        console.log('Return ListAgeGroup Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'ListAgeGroup API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        for (let i = 0; i < data.data.length; i++) {
          data.data[i].id = i;
        }
        callback(data.data);
        return;
      },
      '',
    );
  }

  MobileRegister(
    lang: string,
    age: string,
    country: string,
    state: string,
    city: string,
    referral_user: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'MobileRegister API',
      };
      errorcallback(error);
      return;
    }

    if (age == '' || age == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'age is invalid.',
        Owner: 'MobileRegister API',
      };
      errorcallback(error);
      return;
    }

    if (country == '' || country == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'country is invalid.',
        Owner: 'MobileRegister API',
      };
      errorcallback(error);
      return;
    }

    if (state == '' || state == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'MobileRegister API',
      };
      errorcallback(error);
      return;
    }

    if (city == '' || city == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city is invalid.',
        Owner: 'MobileRegister API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'MobileRegister API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'MobileRegister API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.mobile_register + lang,
      data => {
        console.warn('Send Request >> ', 'MobileRegister');
        console.log('Return MobileRegister Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'MobileRegister API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        age: age,
        country: country,
        state: state,
        city: city,
        referral_user: referral_user,
      },
      secretkey,
      user_pastoo,
    );
  }

  SetInterest(
    lang: string,
    interest: Interest[],
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'SetInterest API',
      };
      errorcallback(error);
      return;
    }

    if (interest.length <= 0 || interest == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'interest is invalid.',
        Owner: 'SetInterest API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.mobile_register_interest + lang,
      data => {
        console.warn('Send Request >> ', 'MobileRegister');
        console.log('Return SetInterest Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'SetInterest API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        interest: interest,
      },
      secretkey,
      user_pastoo,
    );
  }

  ListInterest(
    lang: string,
    callback: (data: favoritesProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'ListInterest API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.list_interest + lang,
      data => {
        console.warn('Send Request >> ', 'ListInterest');
        console.log('Return ListInterest Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'ListInterest API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        for (let i = 0; i < data.data.length; i++) {
          data.data[i].id = i;
        }
        callback(data.data);
        return;
      },
      '',
    );
  }

  ListAds(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: listAdsProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'ListAds API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'ListAds API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'ListAds API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.list_ads + lang,
      data => {
        // console.warn('Send Request >> ', 'ListAds');
        console.log('Return ListAds Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'ListAds API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  ListBusinessCategories(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: businessTabProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.list_business_categories + lang,
      data => {
        // console.warn('Send Request >> ', 'ListBusinessCategories');
        console.log('Return ListBusinessCategories Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'ListBusinessCategories API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        for (let i = 0; i < data.data.length; i++) {
          data.data[i].id = i;
        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  GetSearchToken(
    secretkey: string,
    user_pastoo: string,
    callback: (data: searctokenProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'GetSearchToken API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'GetSearchToken API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.getSearchToken,
      data => {
        console.warn('Send Request >> ', 'GetSearchToken');
        console.log('Return GetSearchToken Data >> ', data);
        if (data.message === 'Forbidden') {
          errorcallback(data.message);
          return;
        } else {
          callback(data.response);
          return;
        }
        // console.log('dataserch',data)

      },
      '', //parameter
      {}, //body
      secretkey,
      user_pastoo,
    );
  }

  url_create_business(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: string) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'GetSearchToken API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.url_create_business + lang,
      data => {
        console.warn('Send Request >> ', 'ListLanguage');
        console.log('Return ListLanguage Data >> ', data);

        // if (data.statusCode != 200) {
        //   const error: ErrorObj = {
        //     Error: 'Response From Server',
        //     ErrorCode: data.statusCode,
        //     Message: data?.Message ? data.Message: data.message,
        //     Owner: 'ListLanguage API',
        //   };
        //   console.error(error);
        //   errorcallback(error);
        //   return;
        // }
        callback(data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  SetBusinessComment(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    comment: BusinessComment,
    business_id: string,
    business_user: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'SetBusinessRank API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'SetBusinessRank API',
      };
      errorcallback(error);
      return;
    }

    if (comment == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'comment is invalid.',
        Owner: 'SetBusinessRank API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.business_comment + lang,
      data => {
        console.warn('Send Request >> ', 'SetBusinessRank');
        console.log('Return SetBusinessRank Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'SetBusinessRank API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '', //parameter
      {
        comment: comment,
        business_id: business_id,
        business_user: business_user,
      }, //body
      secretkey,
      user_pastoo,
    );
  }
  SetBusinessRank(
    secretkey: string,
    user_pastoo: string,
    rank: number,
    business_id: string,
    business_user: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'SetBusinessRank API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'SetBusinessRank API',
      };
      errorcallback(error);
      return;
    }

    if (rank == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'rank is invalid.',
        Owner: 'SetBusinessRank API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.businessRank,
      data => {
        console.warn('Send Request >> ', 'SetBusinessRank');
        console.log('Return SetBusinessRank Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'SetBusinessRank API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '', //parameter
      {
        rank: rank,
        business_id: business_id,
        business_user: business_user,
      }, //body
      secretkey,
      user_pastoo,
    );
  }
  url_create_job(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: string) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'GetSearchToken API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.url_create_job + lang,
      data => {
        console.warn('Send Request >> ', 'url job');
        console.log('Return ListLanguage Data >> ', data);
        // if (data.statusCode != 200) {
        //   const error: ErrorObj = {
        //     Error: 'Response From Server',
        //     ErrorCode: data.statusCode,
        //     Message: data?.Message ? data.Message: data.message,
        //     Owner: 'ListLanguage API',
        //   };
        //   console.error(error);
        //   errorcallback(error);
        //   return;
        // }
        callback(data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  jobs_type_ooperation(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: CooperationProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'GetSearchToken API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'ListBusinessCategories API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.jobs_type_ooperation + lang,
      data => {
        console.warn('Send Request >> ', 'ListLanguage');
        console.log('Return ListLanguage Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'ListLanguage API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        for (let i = 0; i < data.data.length; i++) {
          data.data[i].id = i;
        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  marketplace_categories(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: marketTabProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'Market place categories API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Market place categories API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Market place categories API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.marketplace_categories + lang,
      data => {
        // console.warn('Send Request >> ', 'Market place categories');
        console.log('Return Market place categories Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Market place categories API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        for (let i = 0; i < data.data.length; i++) {
          data.data[i].id = i;
        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  marketplace_policy(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: languageProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.marketplace_policy + lang,
      data => {
        console.warn('Send Request >> ', 'Market place policy');
        console.log('Return Market place policy Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Market place policy API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  marketplace_register(
    secretkey: string,
    user_pastoo: string,
    country: string,
    state: string,
    city: string,
    phone: string,
    address: string,
    lat: string,
    long: string,
    condition: string,
    description: string,
    price: string,
    title: string,
    callback: (data: marketregisterProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.marketplace_register,
      data => {
        console.log('Peyman Test >> ', 'getRegCode');
        console.log('Peyman getRegCode >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data,
            Owner: 'getRegCode API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        title: title,
        condition: condition,
        address: address,
        country: country,
        state: state,
        city: city,
        description: description,
        lat: lat,
        long: long,
        price: price,
        phone: phone,
      },
      secretkey,
      user_pastoo,
    );
  }

  marketplace_edit(
    id: string,
    status: string,
    country: string,
    state: string,
    city: string,
    phone: string,
    address: string,
    lat: string,
    long: string,
    condition: string,
    creation_date: string,
    expiry_date: string,
    description: string,
    price: string,
    title: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: MyAdsEditProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'Marketplace Edit API',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Marketplace Edit API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Marketplace Edit API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.marketplace_edit + id,
      data => {
        console.log('Marketplace Edit API >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data,
            Owner: 'Marketplace Edit API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        title: title,
        status: status,
        condition: condition,
        address: address,
        country: country,
        creation_date: creation_date,
        state: state,
        city: city,
        expiry_date: expiry_date,
        description: description,
        lat: lat,
        long: long,
        price: price,
        phone: phone,
      },
      secretkey,
      user_pastoo,
    );
  }

  deleteMarketplace(
    id: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'Delete Marketplace API',
      };
      errorcallback(error);
      return;
    }


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Delete Marketplace API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Delete Marketplace API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.DELETE(
      Route.marketplace + "/" + id,
      data => {
        console.log('Return Delete Marketplace Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Delete Marketplace API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {},
      secretkey,
      user_pastoo,
    );
  }
  marketplace_register_category(
    secretkey: string,
    user_pastoo: string,
    id: string,
    category: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.marketplace_register_category,
      data => {
        console.log('Peyman Test >> ', 'getRegCodeCategory');
        console.log('Peyman getRegCodeCategory >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data.response,
            Owner: 'getRegCode API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        category: category,
        id: id
        // id: id,
        // category: category,
      },
      secretkey,
      user_pastoo,
    );
  }

  setMarketplaceCategoryArray(
    id: string,
    category: object[],
    secretkey: string,
    user_pastoo: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setMarketplaceCategoryArray API',
      };
      errorcallback(error);
      return;
    }
    if (category.length <= 0 || category == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'category is invalid.',
        Owner: 'setMarketplaceCategoryArray API',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setMarketplaceCategoryArray API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setMarketplaceCategoryArray API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.marketplace_register_category_array,
      data => {
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data.response,
            Owner: 'setMarketplaceCategoryArray API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        category: category,
        id: id
        // id: id,
        // category: category,
      },
      secretkey,
      user_pastoo,
    );
  }

  marketplace_register_image(
    secretkey: string,
    user_pastoo: string,
    id: string,
    iamgeurl: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Market place policy API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.marketplace_register_image,
      data => {
        console.log('Peyman Test >> ', 'getRegCode');
        console.log('Peyman getRegCode >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data.response,
            Owner: 'getRegCode API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        id: id,
        image: iamgeurl,
      },
      secretkey,
      user_pastoo,
    );
  }


  setMarketplaceImageArray(
    id: string,
    iamgeurl: [object],
    secretkey: string,
    user_pastoo: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (iamgeurl.length <= 0 || iamgeurl == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'iamgeurl is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }
    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.marketplace_register_image_array,
      data => {
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data,
            Owner: 'setMarketplaceImageArray API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        id: id,
        image: iamgeurl,
      },
      secretkey,
      user_pastoo,
    );
  }

  podcast_gettoken(
    secretkey: string,
    user_pastoo: string,
    callback: (data: string) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'ListAds API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'ListAds API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.podcast_gettoken,
      data => {
        console.warn('Send Request >> ', 'Podcast Get Token');
        console.log('Return Podcast Get Token Data >> ', data);
        // if (data.statusCode != 200) {
        //   const error: ErrorObj = {
        //     Error: 'Response From Server',
        //     ErrorCode: data.statusCode,
        //     Message: data?.Message ? data.Message: data.message,
        //     Owner: 'Podcast Get Token API',
        //   };
        //   console.error(error);
        //   errorcallback(error);
        //   return;
        // }
        callback(data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  getImagekitToken(
    secretkey: string,
    user_pastoo: string,
    callback: (data: imageuploadProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'ListAds API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'ListAds API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.getImagekitToken,
      data => {
        console.warn('Send Request >> ', 'ListAds');
        console.log('Return ListAds Data >> ', data);
        // if (data.statusCode != 200) {
        //   const error: ErrorObj = {
        //     Error: 'Response From Server',
        //     ErrorCode: data.statusCode,
        //     Message: data?.Message ? data.Message: data.message,
        //     Owner: 'ListAds API',
        //   };
        //   console.error(error);
        //   errorcallback(error);
        //   return;
        // }
        callback(data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  //____________ user

  getUserProfile(
    secretkey: string,
    user_pastoo: string,
    callback: (data: GetprofileProps | undefined) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Get user profile API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Get user profile API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.user_profile,
      data => {
        // console.warn('Send Request >> ', 'Get user profile');
        console.log('Return Get user profile Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Get user profile API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        if (data.data.length > 0) {
          callback(data.data[0]);
        } else {
          callback(undefined);
        }
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  setUserProfile(
    name: string,
    lastname: string,
    age: string,
    state: string,
    city: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (name == '' || name == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'name is invalid.',
        Owner: 'EditUserProfile API',
      };
      errorcallback(error);
      return;
    }
    if (lastname == '' || lastname == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lastname is invalid.',
        Owner: 'EditUserProfile API',
      };
      errorcallback(error);
      return;
    }
    if (age == '' || age == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'age is invalid.',
        Owner: 'EditUserProfile API',
      };
      errorcallback(error);
      return;
    }

    if (state == '' || state == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'EditUserProfile API',
      };
      errorcallback(error);
      return;
    }

    if (city == '' || city == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city is invalid.',
        Owner: 'EditUserProfile API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'EditUserProfile API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'EditUserProfile API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.user_profile,
      data => {
        console.log('Return EditUserProfile Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'EditUserProfile API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data.data);
        return;
      },
      '',
      {
        name: name,
        lastname: lastname,
        age: age,
        state: state,
        city: city,
      },
      secretkey,
      user_pastoo,
    );
  }

  setUserCriticism(
    criticism: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (criticism == '' || criticism == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'criticism is invalid.',
        Owner: 'setUserCriticism API',
      };
      errorcallback(error);
      return;
    }


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setUserCriticism API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setUserCriticism API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.user_criticism,
      data => {
        console.log('Return setUserCriticism Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'setUserCriticism API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        criticism: criticism,
      },
      secretkey,
      user_pastoo,
    );
  }
  deleteUserFavoriteBusiness(
    id: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'deleteUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'deleteUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'deleteUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }
    console.log('route====>', Route.user_favorite + "/business," + id,)
    const network = new Network(Route.root);
    network.DELETE(
      Route.user_favorite + "/business," + id,
      data => {
        console.log('Return deleteUserFavoriteBusiness Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data,
            Owner: 'deleteUserFavoriteBusiness API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {},
      secretkey,
      user_pastoo,
    );
  }
  setUserFavoriteBusiness(
    id: string,
    name: string,
    state: string,
    city: string,
    rank: string,
    image: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }
    if (name == '' || name == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'name is invalid.',
        Owner: 'setUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }
    if (state == '' || state == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'setUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }
    if (city == '' || city == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city is invalid.',
        Owner: 'setUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }
    if (rank == '' || rank == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'rank is invalid.',
        Owner: 'setUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }
    if (image == '' || image == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'image is invalid.',
        Owner: 'setUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setUserFavoriteBusiness API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.user_favorite + "/business",
      data => {
        console.log('Return setUserFavoriteBusiness Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'setUserFavoriteBusiness API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        id: id,
        name: name,
        state: state,
        city: city,
        rank: rank,
        image: image
      },
      secretkey,
      user_pastoo,
    );
  }
  setUserFavoriteMarketplace(
    id: string,
    title: string,
    state: string,
    city: string,
    price: string,
    creation_date: string,
    image: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }
    if (title == '' || title == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'title is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }
    if (state == '' || state == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }
    if (city == '' || city == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }
    if (price == '' || price == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'price is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }
    if (creation_date == '' || creation_date == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'creation_date is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }
    if (image == '' || image == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'image is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.user_favorite + "/marketplace",
      data => {
        console.log('Return setUserFavoriteMarketplace Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data.Message,
            Owner: 'setUserFavoriteMarketplace API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        id: id,
        title: title,
        state: state,
        city: city,
        price: price,
        creation_date: creation_date,
        image: image
      },
      secretkey,
      user_pastoo,
    );
  }

  deleteUserFavoriteJob(
    id: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'deleteUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'deleteUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'deleteUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.DELETE(
      Route.user_favorite + "/job," + id,
      data => {
        console.log('Return deleteUserFavoriteJob Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'deleteUserFavoriteJob API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {},
      secretkey,
      user_pastoo,
    );
  }

  deleteMarketplaceCategory(
    id: string,
    name: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'deleteMarketplaceCategory API',
      };
      errorcallback(error);
      return;
    }
    if (name == '' || name == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'name is invalid.',
        Owner: 'deleteMarketplaceCategory API',
      };
      errorcallback(error);
      return;
    }


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'deleteMarketplaceCategory API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'deleteMarketplaceCategory API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.DELETE(
      Route.marketplace_categories + "/" + id + "," + name,
      data => {
        console.log('Return deleteMarketplaceCategory Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'deleteMarketplaceCategory API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {},
      secretkey,
      user_pastoo,
    );
  }

  deleteMarketplaceImage(
    id: string,
    image_name: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'deleteMarketplaceImage API',
      };
      errorcallback(error);
      return;
    }
    if (image_name == '' || image_name == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'image_name is invalid.',
        Owner: 'deleteMarketplaceImage API',
      };
      errorcallback(error);
      return;
    }


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'deleteMarketplaceImage API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'deleteMarketplaceImage API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.DELETE(
      Route.marketplace_image + "/" + id + "," + image_name,
      data => {
        console.log('Return deleteMarketplaceImage Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'deleteMarketplaceImage API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {},
      secretkey,
      user_pastoo,
    );
  }

  setUserFavoriteJob(
    id: string,
    business: string,
    title: string,
    state: string,
    city: string,
    type_cooperation: string,
    logo: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }
    if (business == '' || business == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'business is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }
    if (title == '' || title == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'title is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }
    if (state == '' || state == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }
    if (city == '' || city == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }
    if (type_cooperation == '' || type_cooperation == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'type_cooperation is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }
    if (logo == '' || logo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'logo is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setUserFavoriteJob API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.user_favorite + "/job",
      data => {
        console.log('Return setUserFavoriteJob Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'setUserFavoriteJob API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        id: id,
        business: business,
        title: title,
        state: state,
        city: city,
        type_cooperation: type_cooperation,
        logo: logo
      },
      secretkey,
      user_pastoo,
    );
  }

  deleteUserFavoriteMarketplace(
    id: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: registerProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'deleteUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'deleteUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'deleteUserFavoriteMarketplace API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.DELETE(
      Route.user_favorite + "/marketplace," + id,
      data => {
        console.log('Return deleteUserFavoriteMarketplace Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'deleteUserFavoriteMarketplace API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {},
      secretkey,
      user_pastoo,
    );
  }
  // marketplace, job , business
  getUserFavorite(
    secretkey: string,
    user_pastoo: string,
    callback: (data: MyAdsProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Get User Favorite',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Get User Favorite',
      };
      errorcallback(error);
      return;
    }
    const network = new Network(Route.root);
    network.GET(
      Route.user_favorite,
      data => {
        console.warn('Send Request >> ', 'Get User Favorite');
        console.log('Return Get User Favorite Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data.message,
            Owner: 'Get User Favorite ',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data.data[0])
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }
  checkUserReferral(
    referral: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: string) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (referral == '' || referral == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'referral is invalid.',
        Owner: 'Check User Referral',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Check User Referral',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Check User Referral',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.user_referral + referral,
      data => {
        console.log('Return Check User Referral Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Check User Referral',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  getUserCreditHistory(
    secretkey: string,
    user_pastoo: string,
    callback: (data: CreditHistoryProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Get credit history ',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Get credit history ',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.user_credit_history,
      data => {
        console.warn('Send Request >> ', 'Get credit history ');
        console.log('Return Get credit history Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Get credit history ',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        for (let i = 0; i < data.data.length; i++) {
          data.data[i].id = i

        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  getUserAds(
    secretkey: string,
    user_pastoo: string,
    callback: (data: MyAdsProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Get User Ads',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Get User Ads',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.user_ads,
      data => {
        console.warn('Send Request >> ', 'Get User Ads');
        console.log('Return Get User Ads Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Get User Ads',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  deletetUser(
    secretkey: string,
    user_pastoo: string,
    callback: (data: any) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'Delete User ',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'Delete User ',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.DELETE(
      Route.user,
      data => {
        console.warn('Send Request >> ', 'Delete User ');
        console.log('Return Delete User Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Get User ',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(data.data);
        return;
      },
      '',
      {},
      secretkey,
      user_pastoo,
    );
  }

  //_____________ Offer
  getOffer(
    lang: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: GetofferProps[]) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'get offer API',
      };
      errorcallback(error);
      return;
    }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'get offer API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'get offer API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.get_offer + lang,
      data => {
        // console.warn('Send Request >> ', 'Get user profile');
        console.log('get offer Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Get Offer API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        for (let i = 0; i < data.data.length; i++) {
          data.data[i].id = i;
        }
        callback(data.data);
        return;
      },
      '',
      secretkey,
      user_pastoo,
    );
  }

  //_____________ Global Settings
  getGlobalSettings(
    callback: (data: GLobalProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    const network = new Network(Route.root);
    network.GET(
      Route.get_global_settings,
      data => {
        console.warn('Send Request >> ', 'Get Global Settings');
        console.log('Return Get Global Settings Data >> ', data);
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data?.Message ? data.Message : data.message,
            Owner: 'Get Global Settings API',
          };
          console.error(error);
          errorcallback(error);
          return;
        }
        callback(JSON.parse(data.body));
        return;
      },
      '',
      '',
      '',
    );
  }

  //_____________ Mobile 
  getMobilePolicy(
    lang: string,
    callback: (data: string) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'Get Mobile Policy API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.mobile_policy + lang,
      data => {
        console.warn('Send Request >> ', 'Get Mobile Policy');
        console.log('Return Get Mobile Policy Data >> ', data);
        // if (data.statusCode != 200) {
        //   const error: ErrorObj = {
        //     Error: 'Response From Server',
        //     ErrorCode: data.statusCode,
        //     Message: data?.Message ? data.Message: data.message,
        //     Owner: 'Get Mobile Policy API',
        //   };
        //   console.error(error);
        //   errorcallback(error);
        //   return;
        // }
        callback(data.text);
        return;
      },
      '',
      '',
      '',
    );
  }

  getMobileAboutPastoo(
    lang: string,
    callback: (data: string) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (lang == '' || lang == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lang is invalid.',
        Owner: 'Get Mobile About Pastoo API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.GET(
      Route.mobile_about_pastoo + lang,
      data => {
        console.warn('Send Request >> ', 'Get Mobile About Pastoo');
        console.log('Return Get Mobile About Pastoo Data >> ', data);
        // if (data.statusCode != 200) {
        //   const error: ErrorObj = {
        //     Error: 'Response From Server',
        //     ErrorCode: data.statusCode,
        //     Message: data?.Message ? data.Message: data.message,
        //     Owner: 'Get Mobile About Pastoo API',
        //   };
        //   console.error(error);
        //   errorcallback(error);
        //   return;
        // }
        callback(data.text);
        return;
      },
      '',
      '',
      '',
    );
  }

  EditBusuness(
    id: string,
    abn: string,
    acn: string,
    address: string,
    city: string,
    city_fa: string,
    country: string,
    country_fa: string,
    description: string,
    description_fa: string,
    email: string,
    fax: string,
    logo: string,
    lat: string,
    long: string,
    mobile: string,
    name: string,
    name_fa: string,
    phone: string,
    rank: string,
    creation_date: string,
    expired_date: string,
    state: string,
    state_fa: string,
    status: string,
    website: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: any) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (id == '' || id == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (abn == '' || abn == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'abn is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (acn == '' || acn == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'acn is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (address == '' || address == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'address is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (city == '' || city == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (city_fa == '' || city_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (country == '' || country == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'country is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (country_fa == '' || country_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'country_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (description == '' || description == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'description is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (description_fa == '' || description_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'description_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (email == '' || email == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'email is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (fax == '' || fax == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'fax is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (logo == '' || logo == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'logo is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (lat == '' || lat == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lat is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (long == '' || long == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'long is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (mobile == '' || mobile == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'mobile is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (name == '' || name == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'name is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (name_fa == '' || name_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'name_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (phone == '' || phone == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'phone is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (rank == '' || rank == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'rank is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (creation_date == '' || creation_date == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'creation_date is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (expired_date == '' || expired_date == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'expired_date is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (state == '' || state == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (state_fa == '' || state_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (status == '' || status == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'status is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (website == '' || website == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'website is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }


    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'get offer API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'get offer API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.business + "/" + id,
      data => {
        console.log('Return SetBusinessExpired Data >> ', data);
        callback(data);
        return;
      },
      '',
      {
        abn: abn,
        acn: acn,
        address: address,
        city: city,
        city_fa: city_fa,
        country: country,
        country_fa: country_fa,
        description: description,
        description_fa: description_fa,
        email: email,
        fax: fax,
        logo: logo,
        lat: lat,
        long: long,
        mobile: mobile,
        name: name,
        name_fa: name_fa,
        phone: phone,
        rank: rank,
        creation_date: creation_date,
        expired_date: expired_date,
        state: state,
        state_fa: state_fa,
        status: status,
        website: website,
      },
      secretkey,
      user_pastoo
    );
  }

  SetBusuness(
    id: string,
    abn: string,
    acn: string,
    address: string,
    city: string,
    city_fa: string,
    country: string,
    country_fa: string,
    description: string,
    description_fa: string,
    email: string,
    fax: string,
    logo: string,
    lat: string,
    long: string,
    mobile: string,
    name: string,
    name_fa: string,
    phone: string,
    creation_date: string,
    state: string,
    state_fa: string,
    website: string,
    image: string[],
    category: string[],
    facebook: string,
    instagram: string,
    linkedin: string,
    secretkey: string,
    user_pastoo: string,
    manager: string,
    staff: string,
    callback: (data: any) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (abn == '' || abn == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'abn is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    // if (acn == '' || acn == undefined) {
    //   const error = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'acn is invalid.',
    //     Owner: 'SetBusinessExpired API',
    //   };
    //   errorcallback(error);
    //   return;
    // }

    if (address == '' || address == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'address is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (city == '' || city == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (city_fa == '' || city_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'city_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (country == '' || country == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'country is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (country_fa == '' || country_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'country_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (description == '' || description == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'description is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (description_fa == '' || description_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'description_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    // if (email == '' || email == undefined) {
    //   const error = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'email is invalid.',
    //     Owner: 'SetBusinessExpired API',
    //   };
    //   errorcallback(error);
    //   return;
    // }

    // if (fax == '' || fax == undefined) {
    //   const error = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'fax is invalid.',
    //     Owner: 'SetBusinessExpired API',
    //   };
    //   errorcallback(error);
    //   return;
    // }

    if (logo == '' || logo == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'logo is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (lat == '' || lat == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'lat is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (long == '' || long == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'long is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (mobile == '' || mobile == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'mobile is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (name == '' || name == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'name is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (name_fa == '' || name_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'name_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (phone == '' || phone == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'phone is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }


    if (creation_date == '' || creation_date == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'creation_date is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }



    if (state == '' || state == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }

    if (state_fa == '' || state_fa == undefined) {
      const error = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state_fa is invalid.',
        Owner: 'SetBusinessExpired API',
      };
      errorcallback(error);
      return;
    }


    // if (facebook == '' || facebook == undefined) {
    //   const error = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'facebook is invalid.',
    //     Owner: 'SetBusinessExpired API',
    //   };
    //   errorcallback(error);
    //   return;
    // }
    // if (instagram == '' || instagram == undefined) {
    //   const error = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'status is invalid.',
    //     Owner: 'SetBusinessExpired API',
    //   };
    //   errorcallback(error);
    //   return;
    // }
    // if (linkedin == '' || linkedin == undefined) {
    //   const error = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'status is invalid.',
    //     Owner: 'SetBusinessExpired API',
    //   };
    //   errorcallback(error);
    //   return;
    // }

    // if (website == '' || website == undefined) {
    //   const error = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'website is invalid.',
    //     Owner: 'SetBusinessExpired API',
    //   };
    //   errorcallback(error);
    //   return;
    // }

    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'get offer API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'get offer API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.business,
      data => {
        console.log('Return SetBusinessExpired Data >> ', data);
        callback(data);
        return;
      },
      '',
      {
        id: id,
        abn: abn,
        acn: acn,
        address: address,
        city: city,
        city_fa: city_fa,
        country: country,
        country_fa: country_fa,
        description: description,
        description_fa: description_fa,
        email: email,
        fax: fax,
        logo: logo,
        lat: lat,
        long: long,
        mobile: mobile,
        name: name,
        name_fa: name_fa,
        phone: phone,
        creation_date: creation_date,
        state: state,
        state_fa: state_fa,
        website: website,
        image: image,
        category: category,
        facebook: facebook,
        instagram: instagram,
        linkedin: linkedin,
        manager: manager,
        staff: staff
      },
      secretkey,
      user_pastoo
    );
  }

  setBusinessImageArray(
    id: string,
    iamgeurl: [object],
    secretkey: string,
    user_pastoo: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (iamgeurl.length <= 0 || iamgeurl == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'iamgeurl is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }
    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.business_image_array + id,
      data => {
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data,
            Owner: 'setMarketplaceImageArray API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        image: iamgeurl,
      },
      secretkey,
      user_pastoo,
    );
  }

  setBusinessImage(
    id: string,
    iamgeurl: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {

    if (iamgeurl.length <= 0 || iamgeurl == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'iamgeurl is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }
    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setMarketplaceImageArray API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.business_image + id,
      data => {
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data,
            Owner: 'setMarketplaceImageArray API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        image: iamgeurl,
      },
      secretkey,
      user_pastoo,
    );
  }

  setBusinessCategoryArray(
    id: string,
    category: object[],
    secretkey: string,
    user_pastoo: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setBusinessCategoryArray API',
      };
      errorcallback(error);
      return;
    }
    if (category.length <= 0 || category == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'category is invalid.',
        Owner: 'setBusinessCategoryArray API',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setBusinessCategoryArray API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setBusinessCategoryArray API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.business_category_array + id,
      data => {
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data.response,
            Owner: 'setBusinessCategoryArray API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        category: category,
      },
      secretkey,
      user_pastoo,
    );
  }

  setBusinessCategory(
    id: string,
    category: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    if (id == '' || id == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'id is invalid.',
        Owner: 'setBusinessCategory API',
      };
      errorcallback(error);
      return;
    }
    if (category.length <= 0 || category == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'category is invalid.',
        Owner: 'setBusinessCategory API',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setBusinessCategory API',
      };
      errorcallback(error);
      return;
    }

    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setBusinessCategory API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.business_category + id,
      data => {
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data.response,
            Owner: 'setBusinessCategory API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        category: category,
      },
      secretkey,
      user_pastoo,
    );
  }
  setJobs(
    id: string,
    about_business: string,
    about_job: string,
    advantages: [],
    business: string,
    business_fa: string,
    contact_email: string,
    country: string,
    pay: string,
    title: string,
    title_fa: string,
    type_cooperation: string,
    logo: string,
    lang_level: string,
    skills: [],
    city: string,
    city_fa: string,
    category: string,
    state: string,
    state_fa: string,
    secretkey: string,
    user_pastoo: string,
    callback: (data: successProps) => void,
    errorcallback: (data: ErrorObj) => void,
  ) {
    // if (id == '' || id == undefined) {
    //   const error: ErrorObj = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'id is invalid.',
    //     Owner: 'setJobs API',
    //   };
    //   errorcallback(error);
    //   return;
    // }
    if (about_business == '' || about_business == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'about_business is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (about_job == '' || about_job == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'about_job is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    // if (advantages == '' || advantages == undefined) {
    //   const error: ErrorObj = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'advantages is invalid.',
    //     Owner: 'setJobs API',
    //   };
    //   errorcallback(error);
    //   return;
    // }
    if (business == '' || business == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'business is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (business_fa == '' || business_fa == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'business_fa is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (category == '' || category == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'category is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    // if (contact_email == '' || contact_email == undefined) {
    //   const error: ErrorObj = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'contact_email is invalid.',
    //     Owner: 'setJobs API',
    //   };
    //   errorcallback(error);
    //   return;
    // }

    if (country == '' || country == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'country is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (logo == '' || logo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'logo is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (pay == '' || pay == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'pay is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (title == '' || title == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'title is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (title_fa == '' || title_fa == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'title_fa is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (type_cooperation == '' || type_cooperation == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'type_cooperation is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    // if (work_hours == '' || work_hours == undefined) {
    //   const error: ErrorObj = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'work_hours is invalid.',
    //     Owner: 'setJobs API',
    //   };
    //   errorcallback(error);
    //   return;
    // }
    // if (creation_date == '' || creation_date == undefined) {
    //   const error: ErrorObj = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'creation_date is invalid.',
    //     Owner: 'setJobs API',
    //   };
    //   errorcallback(error);
    //   return;
    // }
    // if (expiry_date == '' || expiry_date == undefined) {
    //   const error: ErrorObj = {
    //     Error: 'Bad Request',
    //     ErrorCode: 400,
    //     Message: 'expiry_date is invalid.',
    //     Owner: 'setJobs API',
    //   };
    //   errorcallback(error);
    //   return;
    // }
    if (state == '' || state == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'state is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (secretkey == '' || secretkey == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'secretkey is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }
    if (user_pastoo == '' || user_pastoo == undefined) {
      const error: ErrorObj = {
        Error: 'Bad Request',
        ErrorCode: 400,
        Message: 'user_pastoo is invalid.',
        Owner: 'setJobs API',
      };
      errorcallback(error);
      return;
    }

    const network = new Network(Route.root);
    network.POST(
      Route.jobs,
      data => {
        if (data.statusCode != 200) {
          const error: ErrorObj = {
            Error: 'Response From Server',
            ErrorCode: data.statusCode,
            Message: data.response,
            Owner: 'setJobs API',
          };
          errorcallback(error);
          return;
        }
        callback(data);
        return;
      },
      '',
      {
        id: id,
        about_business: about_business,
        about_job: about_job,
        advantages: advantages,
        business: business,
        business_fa: business_fa,
        contact_email: contact_email,
        country: country,
        pay: pay,
        title: title,
        title_fa: title_fa,
        type_cooperation: type_cooperation,
        logo: logo,
        lang_level: lang_level,
        skills: skills,
        city: city,
        city_fa: city_fa,
        category: category,
        state: state,
        state_fa: state_fa
      },
      secretkey,
      user_pastoo,
    );
  }




}