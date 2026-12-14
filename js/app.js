
const tools = [
  {
    name: "EMI Calculator",
    category: "Money",
    icon: "💰",
    description: "Calculate monthly loan payments and interest."
  },
  {
    name: "Savings Calculator",
    category: "Money",
    icon: "🏦",
    description: "Plan your savings and financial goals."
  },
  {
    name: "Percentage Calculator",
    category: "Money",
    icon: "％",
    description: "Calculate percentages quickly and easily."
  },
  {
    name: "To-do List",
    category: "Productivity",
    icon: "✓",
    description: "Organize your daily tasks and priorities."
  },
  {
    name: "Notes",
    category: "Productivity",
    icon: "📝",
    description: "Write and organize your personal notes."
  },
  {
    name: "Pomodoro Timer",
    category: "Productivity",
    icon: "⏱️",
    description: "Focus better with timed work sessions."
  },
  {
    name: "BMI Calculator",
    category: "Health",
    icon: "⚖️",
    description: "Calculate your body mass index."
  },
  {
    name: "Water Tracker",
    category: "Health",
    icon: "💧",
    description: "Keep track of your daily water intake."
  },
  {
    name: "Protein Calculator",
    category: "Health",
    icon: "🥗",
    description: "Estimate your daily protein requirements."
  },
  {
    name: "Word Counter",
    category: "Documents",
    icon: "📄",
    description: "Count words, characters and sentences."
  },
  {
    name: "Text Converter",
    category: "Documents",
    icon: "🔤",
    description: "Convert text into different letter cases."
  },
  {
    name: "Age Calculator",
    category: "Everyday",
    icon: "🎂",
    description: "Calculate your age in years and days."
  }
];

const grid = document.getElementById("toolGrid");
const searchInput = document.getElementById("toolSearch");
const emptyState = document.getElementById("emptyState");
const filterButtons = document.querySelectorAll(".filter");

let selectedCategory = "all";

function displayTools() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredTools = tools.filter(tool => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchText) ||
      tool.category.toLowerCase().includes(searchText) ||
      tool.description.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      tool.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  grid.innerHTML = filteredTools.map(tool => `
    <article class="tool-card">
      <div class="tool-icon">${tool.icon}</div>
      <div class="tool-category">${tool.category}</div>
      <h3>${tool.name}</h3>
      <p>${tool.description}</p>
      <span class="tool-status">Coming soon</span>
    </article>
  `).join("");

  emptyState.hidden = filteredTools.length !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    displayTools();
  });
});

searchInput.addEventListener("input", displayTools);

document.getElementById("year").textContent =
  new Date().getFullYear();

displayTools();
