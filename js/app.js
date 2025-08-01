  const input = document.getElementById("input");
  const suggestions = document.getElementById("ulEl");
  const selected = document.getElementById("selected");

  input.addEventListener("input", () => {
    const query = input.value.trim();
    suggestions.innerHTML = "";

    if (query.length < 2) return;

    fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(query)}`)
      .then(response => response.json())
      .then(data => {
        const repos = (data.items || []).slice(0, 5);

        repos.forEach(repo => {
          const li = document.createElement("li");
          li.textContent = repo.full_name;
          li.style.cursor = "pointer";

          li.onclick = () => {
            const item = document.createElement("li");
            item.style.background = "#E27BEB";
            item.style.border = "1px solid black";
            item.style.position = "relative";
            item.style.paddingRight = "60px"; // место для крестика

            item.innerHTML = `
              <strong>${repo.full_name}</strong><br>
                name: ${repo.language || "не указан"}<br>
                owner: ${repo.owner.login}<br>
                stars: ${repo.stargazers_count}
            `;

            // крестик
            const closeBtn = document.createElement("span");
            closeBtn.textContent = "✖";
            closeBtn.style.position = "absolute";
            closeBtn.style.right = "10px";
            closeBtn.style.top = "8px";
            closeBtn.style.cursor = "pointer";
            closeBtn.style.color = "red";
            closeBtn.title = "Удалить";
            closeBtn.style.fontSize = '40px'

            closeBtn.onclick = (e) => {
              e.stopPropagation(); // не срабатывает клик по родителю
              item.remove();
            };

            item.appendChild(closeBtn);
            selected.appendChild(item);

            suggestions.innerHTML = "";
            input.value = "";
          };

          suggestions.appendChild(li);
        });
      })
      .catch(error => {
        console.error("Ошибка:", error);
      });
  });