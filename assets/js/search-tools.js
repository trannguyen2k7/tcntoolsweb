const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const searchSuggestions = document.getElementById("searchSuggestions");


const tools = [
    {
        name: "Đếm ngày",
        description: "Tính khoảng cách giữa hai ngày",
        keywords: ["đếm ngày", "tính ngày", "khoảng cách ngày", "date counter"],
        link: "../tools/date-counter.html"
    },

    {
        name: "Chuyển đổi đơn vị", 
        description: "Chuyển đổi chiều dài, khối lượng, nhiệt độ, thể tích",
        keywords: ["Đổi đơn vị", "chuyển đổi", "khối lượng", "chiều dài", "nhiệt độ"],
        link: "../tools/unit-converter.html"
    },

    {
        name: "Vòng quay ngẫu nhiên",
        description: "Chọn ngẫu nhiên một kết quả từ danh sách", 
        keywords: ["Vòng quay", "ngẫu nhiên", "random", "quay số", "chọn ngẫu nhiên"],
        link: "../tools/random-wheel.html"
    }
];


function normalizeText(text) {
    return text 
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}


function searchTools(keyword) {
    const normalizedKeyword = normalizeText(keyword);

    if (!normalizedKeyword){
        return [];
    }

    return tools.filter(tool => {
        const name = normalizeText(tool.name);
        const description = normalizeText(tool.description);
        const keywords = tool.keywords
        .map(item => normalizeText(item));

        return (
            name.includes(normalizedKeyword) || 
            description.includes(normalizedKeyword) ||
            keywords.some(item => item.includes(normalizedKeyword))
        );
    });
}



function showSuggestions() {
    const keyword = searchInput.value.trim();

    if (!keyword) {
        searchSuggestions.classList.remove("active");
        return;
    }

    const results = searchTools(keyword);

    searchSuggestions.innerHTML = "";

    if (results.length === 0) {
        searchSuggestions.innerHTML = `
        <div class="no-result">
            Không tìm thấy công cụ phù hợp.
        </div>
        `;
    } else {
        results.slice(0, 5) .forEach(tool => {
            const item = document.createElement("a");

            item.className = "suggestion-item";
            item.href = tool.link;

            const name = document.createElement("strong");
            name.textContent = tool.name;

            const description = document.createElement("span");

            description.textContent = tool.description;
           item.append(name, description);


        searchSuggestions.appendChild(item);

        });

    }
    searchSuggestions.classList.add("active");

}

searchInput.addEventListener("input", showSuggestions);


searchButton.addEventListener("click", () => {
  const results = searchTools(searchInput.value);

  if (results.length > 0) {
    window.location.href = results[0].link;
  }

});


searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        const results = searchTools(searchInput.value);

        if (results.length > 0) {
         window.location.href = results[0].link;
        }
    }

    if (event.key === "Escape") {
        searchSuggestions.classList.remove("active");
    }

});

document.addEventListener("click", event => {
    if (!event.target.closest(".search-container")){
        searchSuggestions.classList.remove("active");
    }
});