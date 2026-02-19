function showFilter() {
  document.getElementById("filterContent").style.display = "block";
  document.getElementById("newContent").style.display = "none";
}

function showAddNew() {
  document.getElementById("newContent").style.display = "flex";
  document.getElementById("filterContent").style.display = "none";
}

function filterArticles() {
  const showOpinion = document.getElementById("opinionCheckbox").checked;
  const showRecipe = document.getElementById("recipeCheckbox").checked;
  const showUpdate = document.getElementById("updateCheckbox").checked;

  const articles = document.querySelectorAll("#articleList article");

  for (let i = 0; i < articles.length; i++) {
    const a = articles[i];

    if (a.classList.contains("opinion")) {
      a.style.display = showOpinion ? "" : "none";
    } else if (a.classList.contains("recipe")) {
      a.style.display = showRecipe ? "" : "none";
    } else if (a.classList.contains("update")) {
      a.style.display = showUpdate ? "" : "none";
    }
  }
}

function addNewArticle() {
  const title = document.getElementById("inputHeader").value.trim();
  const text = document.getElementById("inputArticle").value.trim();

  let type = "";
  let label = "";

  if (document.getElementById("opinionRadio").checked) {
    type = "opinion";
    label = "Opinion";
  } else if (document.getElementById("recipeRadio").checked) {
    type = "recipe";
    label = "Recipe";
  } else if (document.getElementById("lifeRadio").checked) {
    type = "update";
    label = "Update";
  }

  if (title === "" || text === "" || type === "") {
    alert("Please fill out a title, pick a type, and add some text.");
    return;
  }

  const articleList = document.getElementById("articleList");

  const article = document.createElement("article");
  article.className = type;

  const marker = document.createElement("span");
  marker.className = "marker";
  marker.textContent = label;

  const h2 = document.createElement("h2");
  h2.textContent = title;

  const p1 = document.createElement("p");
  p1.textContent = text;

  const p2 = document.createElement("p");
  const link = document.createElement("a");
  link.href = "moreDetails.html";
  link.textContent = "Read more...";
  p2.appendChild(link);

  article.appendChild(marker);
  article.appendChild(h2);
  article.appendChild(p1);
  article.appendChild(p2);

  articleList.appendChild(article);

  document.getElementById("inputHeader").value = "";
  document.getElementById("inputArticle").value = "";
  document.getElementById("opinionRadio").checked = false;
  document.getElementById("recipeRadio").checked = false;
  document.getElementById("lifeRadio").checked = false;

  filterArticles();
  showFilter();
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("filterContent").style.display = "none";
  document.getElementById("newContent").style.display = "none";
  filterArticles();
});
