const clubMembers = {
    'ryuji': {
        name: "Рюдзи Ёсида",
        car: "Porsche 911 Turbo (930) 'Blackbird'",
        img: "ryuji-photo.png",
        description: "Легендарный лидер Mid Night Club. Его черный Porsche 911 стал символом Вангана. Известен своей дисциплиной и строгими правилами отбора в клуб."
    }
};

function openModal(key) {
    const member = clubMembers[key];
    if (member) {
        document.getElementById('modalTitle').innerText = member.name;
        document.getElementById('modalCar').innerText = member.car;
        document.getElementById('modalDesc').innerText = member.description;
        document.getElementById('modalImg').src = member.img;
        document.getElementById('infoModal').style.display = "block";
        document.body.style.overflow = "hidden";
    }
}

function closeModal() {
    document.getElementById('infoModal').style.display = "none";
    document.body.style.overflow = "auto";
}

function openLegacyModal() {
    document.getElementById('legacyModal').style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeLegacyModal() {
    document.getElementById('legacyModal').style.display = "none";
    document.body.style.overflow = "auto";
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal();
        closeLegacyModal();
    }
}