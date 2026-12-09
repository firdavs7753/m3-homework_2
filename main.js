const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        buttons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        cards.forEach(card => {
            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });

    });
});