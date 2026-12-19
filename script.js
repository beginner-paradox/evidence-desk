const room = document.getElementById("room");
const deskView = document.getElementById("desk-view");
const scene = document.getElementById("scene");
const hotspot = document.getElementById("drawer-hotspot");
const backButton = document.getElementById("back");

hotspot.onclick = function () {
    scene.classList.add("zoom");
    setTimeout(function () {
        room.classList.remove("active");
        deskView.classList.add("active");
        scene.classList.remove("zoom");
    }, 800);
};

backButton.onclick = function () {
    deskView.classList.remove("active");
    room.classList.add("active");
};