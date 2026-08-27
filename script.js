let currentGame = "all";


function filterGame(game, button) {

    currentGame = game;

    document.querySelectorAll(".game-card").forEach(card => {
        card.classList.remove("active");
    });

    button.classList.add("active");

    searchSkins();
}


function searchSkins() {

    const input = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const cards = document.querySelectorAll(".skin-card");

    let count = 0;

    cards.forEach(card => {

        const name =
            card.dataset.name.toLowerCase();

        const game =
            card.dataset.game.toLowerCase();

        const matchName =
            name.includes(input);

        const matchGame =
            currentGame === "all" ||
            game === currentGame;

        if (matchName && matchGame) {

            card.style.display = "block";
            count++;

        } else {

            card.style.display = "none";

        }

    });


    document.getElementById("resultCount").textContent =
        count + " kết quả";


    document.getElementById("noResult").style.display =
        count === 0 ? "block" : "none";
}


function showDownload(name) {

    document.getElementById("modalTitle").textContent =
        name;

    /*
        THAY LINK NÀY BẰNG LINK TẢI CỦA BẠN
    */

    document.getElementById("downloadLink").href =
        "https://example.com/";

    document.getElementById("modal").classList.add("show");
}


function closeModal() {

    document.getElementById("modal").classList.remove("show");

}


document.getElementById("modal").addEventListener("click", function(e) {

    if (e.target === this) {
        closeModal();
    }

});


function toggleMenu() {

    const nav = document.querySelector("nav");

    if (nav.style.display === "flex") {
        nav.style.display = "none";
    } else {
        nav.style.display = "flex";
        nav.style.position = "absolute";
        nav.style.top = "72px";
        nav.style.left = "0";
        nav.style.right = "0";
        nav.style.padding = "20px";
        nav.style.background = "#0b0c10";
        nav.style.flexDirection = "column";
    }

}