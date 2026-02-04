const userList = document.querySelector('.post-list')
    const id = localStorage.getItem('UserId');

 async function searchById(event) {
    // console.log(event.target.value);
    const id = event.target.value;
 mainPosts(id);
}

async function mainPosts(id) {
    const posts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
    const postData = await posts.json()
    console.log(postData);

    userList.innerHTML = postData.map(post => 
        postHTML(post)).join('')
}
 
function postHTML(post) {
    return `<div class="post">
      <div class="post__title">
        ${post.title}
      </div>
      <p class="post__body">
        ${post.body}
      </p>
    </div>`
}

mainPosts(id)