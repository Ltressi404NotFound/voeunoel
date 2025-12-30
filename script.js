let state = {
    occasion: '',
    target: 'crush',
    color: '#ffffff'
};

function goToStep(s) {
    document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
    document.getElementById(`step-${s}`).classList.add('active');
}

function setEvent(e) { state.occasion = e; goToStep(3); }

function setTarget(t) {
    state.target = t;
    document.getElementById('t-crush').classList.toggle('active', t === 'crush');
    document.getElementById('t-ami').classList.toggle('active', t === 'ami');
}

function handleImage(input) {
    if (input.files && input.files[0]) {
        let reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('preview').src = e.target.result;
            document.getElementById('preview').style.display = 'block';
            document.getElementById('upload-msg').style.display = 'none';
        }
        reader.readAsDataURL(input.files[0]);
    }
}

function updateTheme(color) {
    state.color = color;
    document.documentElement.style.setProperty('--accent', color);
    // On applique une ombre portée de la couleur choisie pour l'effet "Aura"
    document.querySelector('.form-card').style.boxShadow = `0 20px 50px ${color}22`;
}

function autoGenerate() {
    const name = document.getElementById('nameInp').value || "Toi";
    const msgs = state.target === 'crush' 
        ? [`${name}, ma seule résolution pour 2025, c'est nous.`, `Chaque seconde avec toi est un cadeau.`]
        : [`Une année de plus à conquérir le monde ensemble, ${name} !`, `Force et succès pour toi !`];
    
    document.getElementById('msgInp').value = msgs[Math.floor(Math.random()*msgs.length)];
}

function finish() {
    document.getElementById('res-name').innerText = document.getElementById('nameInp').value;
    document.getElementById('res-msg').innerText = document.getElementById('msgInp').value;
    document.getElementById('res-img').src = document.getElementById('preview').src;
    
    // Appliquer la couleur finale
    document.getElementById('res-name').style.color = state.color;
    goToStep(4);
}