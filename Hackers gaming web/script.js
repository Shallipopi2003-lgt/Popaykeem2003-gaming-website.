function searchGame() {
    let query = document.getElementById("searchInput").value;
    let result = document.getElementById("result");

    if (query.trim() === "") {
        result.textContent = "❌ Please enter something to search.";
    } else {
        result.textContent = "🔎 You searched for: " + query;
    }
}