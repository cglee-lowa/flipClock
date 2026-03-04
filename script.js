function updateClock() {
    const now = new Date();
    updateUnit('hours-tens', Math.floor(now.getHours() / 10));
    updateUnit('hours-ones', now.getHours() % 10);
    updateUnit('minutes-tens', Math.floor(now.getMinutes() / 10));
    updateUnit('minutes-ones', now.getMinutes() % 10);
    updateUnit('seconds-tens', Math.floor(now.getSeconds() / 10));
    updateUnit('seconds-ones', now.getSeconds() % 10);
}

function updateUnit(unitId, newValue) {
    const card = document.querySelector(`[data-unit="${unitId}"]`);
    const currentValue = parseInt(card.querySelector('.top').innerText.trim());

    if (isNaN(currentValue) || newValue !== currentValue) {
        flip(card, newValue);
    }
}

function flip(card, newValue) {
    const top = card.querySelector('.top');
    const bottom = card.querySelector('.bottom');
    const startValue = top.innerText.trim();

    if (startValue == newValue) return;

    const topFlip = document.createElement('div');
    topFlip.classList.add('top-flip');
    topFlip.innerHTML = `<div class="value-content">${startValue}</div>`;

    const bottomFlip = document.createElement('div');
    bottomFlip.classList.add('bottom-flip');
    bottomFlip.innerHTML = `<div class="value-content">${newValue}</div>`;

    topFlip.addEventListener('animationstart', () => {
        top.innerHTML = `<div class="value-content">${newValue}</div>`;
    });

    topFlip.addEventListener('animationend', () => {
        topFlip.remove();
    });

    bottomFlip.addEventListener('animationend', () => {
        bottom.innerHTML = `<div class="value-content">${newValue}</div>`;
        bottomFlip.remove();
        card.classList.remove('flipping');
    });

    card.appendChild(topFlip);
    card.appendChild(bottomFlip);
    card.classList.add('flipping');
}

function setInitialValue(unitId, value) {
    const card = document.querySelector(`[data-unit="${unitId}"]`);
    card.querySelector('.top').innerHTML = `<div class="value-content">${value}</div>`;
    card.querySelector('.bottom').innerHTML = `<div class="value-content">${value}</div>`;
}

function initialSet() {
    const now = new Date();
    setInitialValue('hours-tens', Math.floor(now.getHours() / 10));
    setInitialValue('hours-ones', now.getHours() % 10);
    setInitialValue('minutes-tens', Math.floor(now.getMinutes() / 10));
    setInitialValue('minutes-ones', now.getMinutes() % 10);
    setInitialValue('seconds-tens', Math.floor(now.getSeconds() / 10));
    setInitialValue('seconds-ones', now.getSeconds() % 10);
}

initialSet();
setInterval(updateClock, 1000);
