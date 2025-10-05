"use strict";
var userNameSpace;
(function (userNameSpace) {
    class UserAuth {
        login() {
            console.log("User login function");
        }
    }
    userNameSpace.UserAuth = UserAuth;
    function getList() {
        console.log("List of Users", apiURL);
    }
    userNameSpace.getList = getList;
    const apiURL = "www.com";
})(userNameSpace || (userNameSpace = {}));
var AdminNameSpace;
(function (AdminNameSpace) {
    class UserAuth {
        login() {
            console.log("User login function");
        }
    }
    function getList() {
        console.log("List of Users");
    }
})(AdminNameSpace || (AdminNameSpace = {}));
var user12 = new userNameSpace.UserAuth();
user12.login();
userNameSpace.getList();
