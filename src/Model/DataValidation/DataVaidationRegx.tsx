
// you can tesiting RegEx code in this site >> https://regexr.com/ 

//name can a-z 0-9 max len 50 char is not null 
export const RegxName = {
    en: /^[A-Za-z0-9 ]{1,50}$/,
    fa: /^[آابپتثجچحخدذرزژسشصضطظعغفق  کگلمنوهی 0123456789]{1,30}$/
}
//lastname can a-z 0-9 max len 50 char is not null 
export const RegxLastName = {
    en: /^[A-Za-z0-9 ]{1,50}$/,
    fa: /^[آابپتثجچحخدذرزژسشصضطظعغفق  کگلمنوهی 0123456789]{1,30}$/
}
//mobile must start 61- max len 9 number is not null 
export const RegxMobile = {
    au: {
        en: /^[6][1][-](([4][0-9]{8})|([0][4][0-9]{8}))$/,
        fa: /^[6][1][-](([4][0-9]{8})|([0][4][0-9]{8}))$/
    }
}
//address can a-z 0-9 max len 200 char is not null 
export const RegxAddress = {
    en: /^[A-Za-z0-9 ,]{1,200}$/,
    fa: /^[آابپتثجچحخدذرزژسشصضطظعغفق  کگلمنوهی 0123456789]{1,100}$/
}
//discription can a-z 0-9 max len 200 char is null 
export const RegxDiscription = {
    en: /^[A-Za-z0-9 ]{0,200}$/,
    fa: /^[آابپتثجچحخدذرزژسشصضطظعغفق  کگلمنوهی 0123456789]{0,200}$/
}

//TODO: abn formant ??? 