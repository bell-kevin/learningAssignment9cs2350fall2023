window.addEventListener("load", loadEventListener);
var timer;
var index = 0;
var pictureArray = ["images/cone0.jpg", "images/cone1.jpg", "images/cone2.jpg", "images/cone3.jpg", "images/cone4.jpg", "images/cone5.jpg",
    "images/cone6.jpg", "images/cone7.jpg", "images/cone8.jpg", "images/cone9.jpg", "images/cone10.jpg"];

function loadEventListener() {
    document.getElementById("show").addEventListener("click", showFunction);
    document.getElementById("build").addEventListener("click", function () {
        var vanillaScoops = document.getElementById("vanilla").value;
        var chocolateScoops = document.getElementById("chocolate").value;
        var strawberryScoops = document.getElementById("strawberry").value;
        var totalScoops = parseInt(vanillaScoops) + parseInt(chocolateScoops) + parseInt(strawberryScoops);
        showImage(totalScoops);
        if (totalScoops >= 0 && totalScoops <= 10) {
            document.getElementById("description").innerHTML = "Your ice cream has " + vanillaScoops +
                " vanilla scoops, " + chocolateScoops + " chocolate scoops, and " + strawberryScoops + " strawberry scoops."
                + "<br>" + "Your ice cream has " + totalScoops + " scoops." + "Your cone is building and will be delivered shortly.";
        }
    });

    document.getElementById("showAll").addEventListener("click", startShow);
    document.getElementById("showEnd").addEventListener("click", function () {
        clearInterval(timer);
    });
}

function showFunction() {
    var vanillaScoops = document.getElementById("vanilla").value;
    var chocolateScoops = document.getElementById("chocolate").value;
    var strawberryScoops = document.getElementById("strawberry").value;
    var totalScoops = parseFloat(vanillaScoops) + parseFloat(chocolateScoops) + parseFloat(strawberryScoops);
    showImage(totalScoops);
}

function showImage(totalScoops) {
    clearInterval(timer);
    if (totalScoops > 10) {
        document.getElementById("picture").src = "images/cone0.jpg";
        document.getElementById("description").innerHTML = "Your ice cream has " + totalScoops + " scoops." + "<br>" + "Your cone is too big to build.";
        index = 0;
    }
    else if (totalScoops < 0) {
        document.getElementById("picture").src = "images/cone0.jpg";
        document.getElementById("description").innerHTML = "Your ice cream has " + totalScoops + " scoops." + "<br>" + "Your cone is too small to build.";
        index = 0;
    }
    else {
        document.getElementById("picture").src = "images/cone" + totalScoops + ".jpg";
        document.getElementById("description").innerHTML = "Your ice cream has " + totalScoops + " scoops." + "<br>" + "Your cone is building and will be delivered shortly.";
        index = totalScoops;
    }
}

function startShow() {
    clearInterval(timer);
    timer = setInterval(changePicture, 1000);
}

function changePicture() {
    document.getElementById("picture").src = pictureArray[index];
    index = index + 1;
    if (index >= pictureArray.length) {
        index = 0;
    }
}