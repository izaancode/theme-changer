var isDark = false;

function changeTheme() {

    var body = document.getElementById("page");

    if(isDark == false){
        body.className = "dark";
        isDark = true;
    }
    else{
        body.className = "light";
        isDark = false;
    }

}