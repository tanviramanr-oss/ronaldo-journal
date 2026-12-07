function writeChapterNote(event) {
    event.preventDefault();

    const input = document.querySelector("#chapter-input");
    const response = document.querySelector("#chapter-response");
    const pick = input.value.trim();

    if (!pick) {
        response.textContent = "Type a club or country to get your note.";
        input.focus();
        return;
    }

    const chapterFacts = [
        { match: "sporting", note: "Sporting CP is where Ronaldo made his senior debut in 2002." },
        { match: "manchester united", note: "At Manchester United, Ronaldo won his first Champions League title and his first Ballon d'Or." },
        { match: "real madrid", note: "Ronaldo scored 450 goals for Real Madrid and won four Champions League titles there." },
        { match: "juventus", note: "Ronaldo's Juventus chapter brought two Serie A titles." },
        { match: "al nassr", note: "Al Nassr began a new chapter in Ronaldo's career in 2023." },
        { match: "portugal", note: "With Portugal, Ronaldo celebrated the Euro 2016 and Nations League 2019 titles." }
    ];

    const selected = chapterFacts.find((chapter) => pick.toLowerCase().includes(chapter.match));
    response.textContent = selected
        ? selected.note
        : `${pick} is your pick! Ronaldo's career is full of chapters worth exploring.`;
}

document.querySelector("#chapter-form").addEventListener("submit", writeChapterNote);

window.addEventListener("load", () => {
    window.alert("Welcome to The Ronaldo Journal! Take a quick look through the story, milestones, and photo diary.");
});
