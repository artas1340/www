const fetchUsers = async () => {
    resultsElement.innerHTML = '';
    resultsElement.append(spinner);
    try {
        const resp = await fetch('https://jsonplaceholder.typicode.com/users')
        const users = await resp.json();
        spinner.remove();
        const userElements = [];
        for (const user of users) {
            const userElement = createUserElement(user);
            userElements.push(userElement);
        }
        resultsElement.append(...userElements);
    } catch (error) {
        console.error(error);
    }
};
const createUserElement = (user) => {
    const userElement = document.createElement('div');
    const userNameElement = document.createElement('div');
    userNameElement.textContent = `Name: ${user.name}`;
    userElement.append(userNameElement);
    const userEmailElement = document.createElement('div');
    userEmailElement.textContent = `Email: ${user.email}`;
    userElement.append(userEmailElement);
    return userElement;
};

const fetchPostsData = async () => { resultsElement.innerHTML = '';
    resultsElement.append(spinner);
    try {
        const resp = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data = await resp.json();
        spinner.remove();
        const postElements = [];
        for (const post of data) {
            const postElement = createUserElement(post);
            postElements.push(postElement);
        }
        resultsElement.append(...postElements);
    } catch (error) {
        console.error(error);
    }

};
const createElement = (post) => {
const postElement = document.createElement('div');
    const postTitleElement = document.createElement('div');
    postTitleElement.textContent = `Name: ${post.title}`;
    postElement.append(postTitleElement);
    const postBodyElement = document.createElement('div');
    postBodyElement.textContent = `Email: ${post.body}`;
    postElement.append(postElement, postBodyElement, postTitleElement, );
    return postElement;
};


const resultsElement = document.querySelector('#results');
const fetchUsersButton = document.querySelector('#fetch-users');
const fetchPostsButton = document.querySelector('#fetch-posts');
fetchUsersButton.addEventListener('click', () => {
    fetchUsers();
});
fetchPostsButton.addEventListener('click', () => {
    fetchPostsData();
});
const spinner = document.createElement('div');
spinner.classList.add('spinner');




const fetchPostsData = async (userID) => { 
resultsContainer.innerHTML = '';
    resultsContainer.append(spinner);
    const url = 'https://jsonplaceholder.typicode.com/posts${userId ?' ?userId=${UserId}:''}';



};