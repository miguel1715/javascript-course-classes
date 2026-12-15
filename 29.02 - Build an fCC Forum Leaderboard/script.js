const forumLatest =
  "https://cdn.freecodecamp.org/curriculum/forum-latest/latest.json";
const forumTopicUrl = "https://forum.freecodecamp.org/t/";
const forumCategoryUrl = "https://forum.freecodecamp.org/c/";
const avatarUrl = "https://cdn.freecodecamp.org/curriculum/forum-latest";

const allCategories = {
  299: { category: "Career Advice", className: "career" },
  409: { category: "Project Feedback", className: "feedback" },
  417: { category: "freeCodeCamp Support", className: "support" },
  421: { category: "JavaScript", className: "javascript" },
  423: { category: "HTML - CSS", className: "html-css" },
  424: { category: "Python", className: "python" },
  432: { category: "You Can Do This!", className: "motivation" },
  560: { category: "Back-End Development", className: "backend" },
};

function viewCount(viewNumber) {
  if (viewNumber >= 1000) {
    return Math.floor(viewNumber / 1000) + "k";
  } else {
    return viewNumber;
  }
}

function timeAgo(timeStamp) {
  const timeNow = Date.now();
  const timeStampToDate = new Date(timeStamp);
  const timeElapsed = timeNow - timeStampToDate;

  const toMinutes = Math.floor(timeElapsed / 1000 / 60);

  if (toMinutes < 60) {
    return toMinutes + "m ago";
  }

  const toHours = Math.floor(toMinutes / 60);

  if (toHours < 24) {
    return toHours + "h ago";
  }

  const toDays = Math.floor(toHours / 24);

  return toDays + "d ago";
}

function forumCategory(selectedID) {
  let category;
  let className;

  if (selectedID in allCategories) {
    category = allCategories[selectedID].category;
    className = allCategories[selectedID].className;
  } else {
    category = "General";
    className = "general";
  }
  return `<a class="category ${className}" href="${forumCategoryUrl}${className}/${selectedID}">${category}</a>`;
}

function avatars(posters, users) {
  return posters
    .map((poster) => {
      const user = users.find((user) => user.id === poster.user_id);

      if (user) {
        let replacement = user.avatar_template.replace("{size}", 30);

        if (user.avatar_template.startsWith("/")) {
          replacement = avatarUrl + replacement;
        }

        return `<img src="${replacement}" alt="${user.name}">`;
      }
    })
    .join("");
}

const fetchData = async () => {
  try {
    const res = await fetch(forumLatest);

    const mainData = await res.json();

    showLatestPosts(mainData);
  } catch (error) {
    console.log(error);
  }
};

const postsContainer = document.getElementById("posts-container");

function showLatestPosts(data) {
  const { users, topic_list } = data;
  const { topics } = topic_list;

  postsContainer.innerHTML = topics
    .map(
      ({
        id,
        title,
        views,
        posts_count,
        slug,
        posters,
        category_id,
        bumped_at,
      }) => {
        return `
        <tr>
          <td>
            <a class="post-title" href="${forumTopicUrl}${slug}/${id}">${title}</a>
            ${forumCategory(category_id)}
          </td>
          <td>
            <div class="avatar-container">${avatars(posters, users)}</div>
          </td>
          <td>${posts_count - 1}</td>
          <td>${viewCount(views)}</td>
          <td>${timeAgo(bumped_at)}</td>
        </tr>
      `;
      },
    )
    .join("");
}

fetchData();
