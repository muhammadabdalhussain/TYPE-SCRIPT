namespace userNameSpace {
     export class UserAuth {
        login() {
            console.log("User login function");
        }
    }

    export function getList() {
        console.log("List of Users", apiURL);
    }
    const apiURL ="www.com"
}

namespace AdminNameSpace {
    class UserAuth {
        login() {
            console.log("User login function");
        }
    }

    function getList() {
        console.log("List of Users");
    }
    
}

var user12 = new userNameSpace.UserAuth();
user12.login()
userNameSpace.getList()