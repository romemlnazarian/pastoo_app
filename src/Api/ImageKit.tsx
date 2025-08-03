

import ImageKit from "imagekit-javascript";
import { Route } from './Route';

export default class ImageUploader {

    token: string = ''
    signature: string = ''
    imagekit: ImageKit

    constructor(token: string, signature: string) {

        var imagekitConfigOptions = {
            urlEndpoint: Route.imagekit_endpoint,
            publicKey: "public_kVgQPnsHADP50xFvK9wvMQMYGOo=",
            authenticationEndpoint: Route.root + Route.getImagekitToken
        };

        this.imagekit = new ImageKit(imagekitConfigOptions);
        console.log('dddddddddddddddddddddd', this.imagekit)
        console.log('tokennnnnnnnnnnnnn', imagekitConfigOptions)
    }

    addToken(token: string, signature: string) {
        this.token = token;
        this.signature = signature;
        console.log("ImageUpload >> Token:  ", this.token);
        console.log("ImageUpload >> signature:  ", this.signature);
    }

    getToken() {
        console.log("ImageUpload >> Token:  ", this.token);
        console.log("ImageUpload >> signature:  ", this.signature);
        return (
            {
                token: this.token,
                signature: this.signature
            }
        );
    }

    getImagekitUrlFromPath(imagePath: string, transformationArr: any, transformationPostion: any) {
        var urlEndpoint = Route.imagekit_endpoint;
        var ikOptions = {
            urlEndpoint,
            path: imagePath,
            transformation: transformationArr,
            transformationPostion
        };
        if (transformationPostion) {
            ikOptions.transformationPostion = transformationPostion;
        }
        var imageURL = this.imagekit.url(ikOptions);

        return decodeURIComponent(imageURL);
    }

    getImagekitUrlFromSrc(imageSrc: string, transformationArr: any) {
        var ikOptions = {
            src: imageSrc,
            transformation: transformationArr
        }
        var imageURL = this.imagekit.url(ikOptions);

        return decodeURIComponent(imageURL);
    }

    uploadFile(file: any, tags: string[] = [""]) {
        console.log('aasdasdasdasds', file)
        // console.log('tokennnnnnnnnnnnnn22222',imagekitConfigOptions)
        return new Promise((callback, errorcallback) => {
            this.imagekit.upload({
                file: file.base64,
                fileName: file.fileName //you can change this and generate your own name if required
            }, function (err: any, result: any) {
                if (err)
                    errorcallback(err);
                callback(result);
            })
        })
    }

    uploadBusinessFile(file: File, tags: string[] = [""]) {
        return new Promise((callback, errorcallback) => {
            this.imagekit.upload({
                file,
                fileName: "mobile/Business/" + file.name, //you can change this and generate your own name if required
            }, function (err: any, result: any) {
                if (err)
                    errorcallback(err);
                callback(result);
            })
        })
    }
    uploadJobFile(file: File, tags: string[] = [""]) {
        return new Promise((callback, errorcallback) => {
            this.imagekit.upload({
                file,
                fileName: "mobile/Jobs/" + file.name, //you can change this and generate your own name if required
            }, function (err: any, result: any) {
                if (err)
                    errorcallback(err);
                callback(result);
            })
        })
    }
    uploadMarketplaceFile(file: File, tags: string[] = [""], callback: any) {
        return new Promise((callback, errorcallback) => {
            this.imagekit.upload({
                file,
                fileName: "mobile/Marketplaces/" + file.name, //you can change this and generate your own name if required
            }, function (err: any, result: any) {
                if (err)
                    errorcallback(err);
                callback(result);
            })
        })
    }
    uploadChatFile(file: File, tags: string[] = [""]) {
        return new Promise((callback, errorcallback) => {
            this.imagekit.upload({
                file,
                fileName: "mobile/Chats/" + file.name, //you can change this and generate your own name if required
            }, function (err: any, result: any) {
                if (err)
                    errorcallback(err);
                callback(result);
            })
        })
    }



}
