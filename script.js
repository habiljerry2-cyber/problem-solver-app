// --- JavaScript for Problem Solver App ---

// Load problems from localStorage
let problems = JSON.parse(localStorage.getItem("problems")) || [];
let currentFilter = 'all';

// Display problems
function loadProblems() {
    const list = document.getElementById("problemList");
    list.innerHTML = "";
    problems.forEach((p, index) => {
        if(currentFilter !== 'all' && p.category !== currentFilter) return;
        const li = document.createElement("li");
        li.className = p.category + (p.status === "Solved" ? " solved" : "");
        li.innerHTML = `<span class="category">[${p.category}]</span> ${p.problem}`;
        const btn = document.createElement("button");
        btn.textContent = p.status === "Solved" ? "✔️" : "Solve";
        btn.onclick = () => markSolved(index);
        li.appendChild(btn);
        list.appendChild(li);
    });
    updateProgress();
}

// Add a new problem
function addProblem() {
    const problemText = document.getElementById("problemInput").value.trim();
    const category = document.getElementById("category").value;
    if(!problemText) return alert("Enter a problem!");
    problems.push({ problem: problemText, category, status: "Pending" });
    localStorage.setItem("problems", JSON.stringify(problems));
    document.getElementById("problemInput").value = "";
    loadProblems();
}

// Mark a problem as solved
function markSolved(index) {
    problems[index].status = "Solved";
    localStorage.setItem("problems", JSON.stringify(problems));
    loadProblems();

    // 🎉 Confetti when solved
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}

// Filter problems by category
function filterCategory(cat) {
    currentFilter = cat;
    loadProblems();
}

// Update the progress bar
function updateProgress() {
    if(problems.length === 0) {
        document.getElementById("progressBar").style.width = "0%";
        return;
    }
    const solved = problems.filter(p => p.status === "Solved").length;
    const percent = Math.round((solved / problems.length) * 100);
    document.getElementById("progressBar").style.width = percent + "%";
}

// Initial load
loadProblems();

