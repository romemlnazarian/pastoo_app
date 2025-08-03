

export default class Network {
    log_enable = false;
    is_info_base = false;
    root!: string;
    token!: string;
    constructor(baseURL: string) {
        this.root = baseURL;
    }
    POST(controller: string, callback: (data: any) => void, param: string = "", body: any = '', secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }

    GET(controller: string, callback: (data: any) => void, param: string = "", secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'GET',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                // body: JSON.stringify(body),
            })
                .then(function (data) {
                    console.log("network fetch" ,data );
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'GET',
                headers: {
                    "Content-Type": "application/json",
                },
                // body: JSON.stringify(body),
            })
                .then(function (data) {
                    console.log("network fetch" ,data );
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }

    PUT(controller: string, callback: (data: any) => void, param: string = "", body: any = '', secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                body: JSON.stringify(body),
            })
                .then(function (data) { 
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'PUT',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }

    DELETE(controller: string, callback: (data: any) => void, param: string = "", body: any = '', secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'DELETE',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'DELETE',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }

    HEAD(controller: string, callback: (data: any) => void, param: string = "", body: any = '', secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'HEAD',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'HEAD',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }
    CONNECT(controller: string, callback: (data: any) => void, param: string = "", body: any = '', secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'CONNECT',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'CONNECT',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }

    OPTIONS(controller: string, callback: (data: any) => void, param: string = "", body: any = '', secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'OPTIONS',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'OPTIONS',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }

    TRACE(controller: string, callback: (data: any) => void, param: string = "", body: any = '', secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'TRACE',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'TRACE',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }
    PATCH(controller: string, callback: (data: any) => void, param: string = "", body: any = '', secretkey: string = "", user_pastoo: string = "") {
        if (secretkey != "" && user_pastoo != "") {
            fetch(this.root + controller + "?" + param, {
                method: 'PATCH',
                headers: {
                    "Content-Type": "application/json",
                    "pastoo_user": user_pastoo,
                    "Authorization": secretkey,
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        } else {
            fetch(this.root + controller + "?" + param, {
                method: 'PATCH',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            })
                .then(function (data) {
                    data.json().then(dd => {
                        callback(dd);
                    })
                })
                .catch(function (error) {
                    console.error('Network Error:', error);
                });
        }
    }
}
