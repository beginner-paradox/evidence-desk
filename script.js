const room = document.getElementById("room");
const deskView = document.getElementById("desk-view");
const scene = document.getElementById("scene");
const hotspot = document.getElementById("drawer-hotspot");
const backButton = document.getElementById("back");

// hotspot.onclick = function () {
//     scene.classList.add("zoom");
//     setTimeout(function () {
//         room.classList.remove("active");
//         deskView.classList.add("active");
//         scene.classList.remove("zoom");
//     }, 800);
// };

hotspot.onclick = function () {
    const s = scene.getBoundingClientRect();
    const h = hotspot.getBoundingClientRect();

    // center of the drawer on the screen
    const cx = h.left + h.width / 2;
    const cy = h.top + h.height / 2;

    // how far to move it so it ends up in the middle
    const dx = window.innerWidth / 2 - cx;
    const dy = window.innerHeight / 2 - cy;

    // how much to zoom so the drawer fills most of the screen
    const zoom = Math.min(window.innerWidth / h.width, window.innerHeight / h.height) * 0.7;

    scene.style.transformOrigin = (cx - s.left) + "px " + (cy - s.top) + "px";
    scene.style.transform = "translate(" + dx + "px, " + dy + "px) scale(" + zoom + ")";
    room.classList.add("zooming");

    setTimeout(function () {
        room.classList.remove("active", "zooming");
        deskView.classList.add("active");
        scene.style.transform = "";
        scene.style.transformOrigin = "";
    }, 1500);
};

backButton.onclick = function () {
    deskView.classList.remove("active");
    room.classList.add("active");
    stage.classList.remove("open");
    setDrawerContents(null);
    activeCandy = null;
};

const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
const clueText = document.getElementById("clue-text");
const clueDrawer = document.querySelector(".clue");
const paperTray = document.getElementById("papers");
const photoTray = document.getElementById("photos");
const photoFrames = photoTray.querySelectorAll(".photo-frame");
const diaryTray = document.getElementById("diary");
const songTray = document.getElementById("song-tray");
const songAudio = new Audio("drum_beat.mp3");
const paperNotes = paperTray.querySelectorAll(".paper");
const mapTray = document.getElementById("maps");
const count = document.getElementById("count");
const stamp = document.getElementById("stamp");

let x = 0;
let y = 0;
let activeCandy = null;
const found = new Set();

function setDrawerContents(itemId) {
    const showPapers = itemId === "letter";
    const showMaps = itemId === "map";
    const showPhotos = itemId === "photo";
    const showDiary = itemId === "list";
    const showSong = itemId === "song";

    clueDrawer.classList.toggle("has-papers", showPapers);
    clueDrawer.classList.toggle("has-maps", showMaps);
    clueDrawer.classList.toggle("has-photos", showPhotos);
    clueDrawer.classList.toggle("has-diary", showDiary);
    clueDrawer.classList.toggle("has-song", showSong);

    paperTray.setAttribute("aria-hidden", String(!showPapers));
    mapTray.setAttribute("aria-hidden", String(!showMaps));
    photoTray.setAttribute("aria-hidden", String(!showPhotos));
    diaryTray.setAttribute("aria-hidden", String(!showDiary));
    songTray.setAttribute("aria-hidden", String(!showSong));

    if (showSong) {
        songAudio.currentTime = 0;
        songAudio.play().catch(error => {
            console.error("Could not play drum_beat.mp3:", error);
        });
    } else {
        songAudio.pause();
        songAudio.currentTime = 0;
    }

    if (showPapers) {
        const positions = [];

        for (const paper of paperNotes) {
            const maxLeft = clueDrawer.clientWidth - paper.offsetWidth - 16;
            const maxTop = clueDrawer.clientHeight - paper.offsetHeight - 16;
            let left;
            let top;
            let attempts = 0;

            do {
                left = 8 + Math.random() * Math.max(0, maxLeft - 8);
                top = 8 + Math.random() * Math.max(0, maxTop - 8);
                attempts += 1;
            } while (
                positions.some(position =>
                    Math.hypot(position.left - left, position.top - top) < 70
                ) && attempts < 20
            );

            paper.style.left = left + "px";
            paper.style.top = top + "px";
            paper.style.setProperty(
                "--rotation",
                (Math.random() * 14 - 7) + "deg"
            );
            positions.push({ left, top });
        }
    }

    if (showPhotos) {
        for (const frame of photoFrames) {
            const maxLeft = photoTray.clientWidth - frame.offsetWidth - 16;
            const maxTop = photoTray.clientHeight - frame.offsetHeight - 24;

            frame.style.left =
                (8 + Math.random() * Math.max(0, maxLeft - 8)) + "px";
            frame.style.top =
                (8 + Math.random() * Math.max(0, maxTop - 8)) + "px";
            frame.style.setProperty(
                "--rotation",
                (Math.random() * 24 - 12) + "deg"
            );
        }
    }
}

document.onkeydown = function (event) {
    if (!deskView.classList.contains("active")) return;

    // Enter pulls out the drawer with contents for the selected object.
    if (event.key === "Enter") {
        event.preventDefault();
        if (activeCandy) {
            clueText.textContent = activeCandy.dataset.clue;
            setDrawerContents(activeCandy.id);
            stage.classList.add("open");

            found.add(activeCandy.id);
            count.textContent = found.size;
            if (found.size === 5) stamp.classList.add("show");
        }
        return;
    }

    if (!event.key.includes("Arrow")) return;
    event.preventDefault();

    // update
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // limit
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // move
    glass.style.left = x + "px";
    glass.style.top = y + "px";

    // moving closes any open drawer
    stage.classList.remove("open");
    setDrawerContents(null);
    activeCandy = null;

    // check: is the glass covering more than half of an object?
    for (const candy of candies) {
        const overlapW = Math.min(x + 100, candy.offsetLeft + 80) - Math.max(x, candy.offsetLeft);
        const overlapH = Math.min(y + 100, candy.offsetTop + 80) - Math.max(y, candy.offsetTop);
        const overlap = Math.max(0, overlapW) * Math.max(0, overlapH);

        if (overlap > 80 * 80 * 0.5) {
            candy.classList.add("big");
            activeCandy = candy;
        } else {
            candy.classList.remove("big");
        }
    }
};