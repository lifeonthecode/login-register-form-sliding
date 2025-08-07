
const container = document.getElementById('container');
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const progressBarContainer = document.getElementById('progressBarContainer');
const progressBar = document.getElementById('progressBar');


signUpButton.addEventListener('click', () => {
    container.classList.add('right-panel-active');
    progressBarContainer.classList.add('left');
    updateProgressBar('registerForm', 'register');

});


signInButton.addEventListener('click', () => {
    container.classList.remove('right-panel-active');
    progressBarContainer.classList.remove('left');
    updateProgressBar('loginForm', 'login');

});




const updateProgressBar = (formId, type) => {
    const inputs = document.querySelectorAll(`#${formId} input`);
    // change progress bar color 
    if (type === 'register') {
        progressBar.style.backgroundColor = '#f83d8e'
    } else {
        progressBar.style.backgroundColor = '#1e90ff'
    }

    const calculateProgress = () => {
        let filled = 0;
        inputs.forEach(field => {
            if (field.value.trim() !== "") {
                filled++;
            }
        });

        const percentage = (filled / inputs.length) * 100;
        progressBar.style.height = `${percentage}%`;
    };

    inputs.forEach(input => {
        input.removeEventListener('input', calculateProgress);
        input.addEventListener('input', calculateProgress);
    });

    calculateProgress();
};

updateProgressBar('loginForm', 'login');


