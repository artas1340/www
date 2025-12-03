const clickMeButton = document.querySelector('#click-me-button');

let count = 0;





clickMeButton.addEventListener(
    'click',
    () => {
        const heading = document.querySelector('h1');
        heading.innerText = count;
        count = count + 1;
    },
);

