//quesryselectorall = suecht alli filter buttons und ausschnite
const filterButtons = document.querySelectorAll('.filter'); 
const observations = document.querySelectorAll('.obs');


//nur the one which is active is shown active
function setActiveButton(activeButton) {
    filterButtons.forEach(function (b) {
        b.classList.remove('is-active'); //aktiv überall entfernen
        b.classList.remove('is-parent'); //überkategorie markierung überall entfernen
    });
    activeButton.classList.add('is-active');

    //wenn unterkategorie gewählt: überkategorie markieren
    const parentName = activeButton.dataset.parent;
    if (parentName) {
        const parentButton = document.querySelector('.filter[data-filter="' + parentName + '"]');
        parentButton.classList.add('is-parent');
    }
}

//passt ausschnit dann is dimmed und wenn ned denn entfenrt
function filterObservations(selected) {
    observations.forEach(function (obs) {
        const categories = obs.dataset.category.split(' '); //das filter unterkateogire gspilltet wird
        const match = selected === 'all' || categories.includes(selected); //match = wenn all gewählt ist
        obs.classList.toggle('is-dimmed', !match);

        //wenn ausgegraut: info automatisch zuklappen
        if (!match) {
            closeInfo(obs);
        }
    });
}

//wenn jemand auf button klick, führe folgendes aus:
function handleFilterClick(event) {
    const button = event.currentTarget;
    const selected = button.dataset.filter; //liest data-filter

    setActiveButton(button);
    filterObservations(selected);
}

filterButtons.forEach(function (button) {
    button.addEventListener('click', handleFilterClick);
});

//info bi de ausschnitt uf und zue klappe
const infoButtons = document.querySelectorAll('.info-toggle');

//klappt die info von einem ausschnitt zu (wird an zwei stellen gebraucht: beim filtern und beim aufklappen)
function closeInfo(obs) {
    obs.classList.remove('is-open');
    obs.querySelector('.info-toggle').textContent = '[+]';
}

function toggleInfo(event) {
    const button = event.currentTarget;
    const figure = button.closest('.obs');
    if (figure.classList.contains('is-dimmed')) return; //ausgegraut = nicht aufklappbar, funktion hört hier auf

    //alle anderen zuklappen, damit immer nur eine info offen ist
    observations.forEach(function (obs) {
        if (obs !== figure) {
            closeInfo(obs);
        }
    });

    const isOpen = figure.classList.toggle('is-open');
    button.textContent = isOpen ? '[–]' : '[+]';
}

infoButtons.forEach(function (button) {
    button.addEventListener('click', toggleInfo);
});