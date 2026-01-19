//Osnovne promenljive
const platno = document.getElementById("gameCanvas");
const kontekst = platno.getContext("2d");

let rezultat = 0;
let krajIgre = false;
let vremePocetka = Date.now();
let vremeKraja = null;

const igrac = {
    x: 280,
    y: 360,
    sirina: 40,
    visina: 20,
    brzina: 6
};

let objekti = [];
const tasteri = {};

window.addEventListener("keydown", e => tasteri[e.key] = true);
window.addEventListener("keyup", e => tasteri[e.key] = false);

//Dugme igraj ponovo
const dugmePonovo = document.createElement("button");
dugmePonovo.textContent = "Igraj ponovo";
dugmePonovo.style.display = "none";
dugmePonovo.style.marginTop = "10px";
dugmePonovo.style.padding = "8px 16px";
dugmePonovo.style.fontSize = "16px";
document.body.appendChild(dugmePonovo);

dugmePonovo.onclick = () => {
    rezultat = 0;
    krajIgre = false;
    vremePocetka = Date.now();
    vremeKraja = null;
    objekti = [];
    dugmePonovo.style.display = "none";
    glavnaPetlja();
};

// Kreiranje objekta
const kreirajObjekat = () => ({
    x: Math.random() * 560,
    y: 0,
    velicina: 20,
    brzina: 2 + Math.random() * 3,
    dobar: Math.random() > 0.3
});

// Provera sudara
// Matematicka definicija sudara(uradio i napisao uz pomoc interneta)
const sudar = (a, b) => (
    a.x < b.x + b.velicina &&
    a.x + a.sirina > b.x &&
    a.y < b.y + b.velicina &&
    a.y + a.visina > b.y
);

// MAP – pomeranje objekata
const pomeriObjekte = niz =>
    niz.map(o => ({ ...o, y: o.y + o.brzina }));

// FILTER – uklanjanje van ekrana
const ukloniVanEkrana = niz =>
    niz.filter(o => o.y < platno.height);

// FILTER + REDUCE – sudari i poeni
const obradiSudare = niz => {
    const pogodjeni = niz.filter(o => sudar(igrac, o));

    const poeni = pogodjeni.reduce((zbir, o) =>
        o.dobar ? zbir + 1 : zbir - 2
        , 0);

    rezultat += poeni;

    return niz.filter(o => !sudar(igrac, o));
};

// MAP – crtanje objekata
const nacrtajObjekte = niz =>
    niz.map(o => {
        kontekst.fillStyle = o.dobar ? "#22c55e" : "#ef4444";
        kontekst.fillRect(o.x, o.y, o.velicina, o.velicina);
    });

const nacrtajIgraca = () => {
    kontekst.fillStyle = "#38bdf8";
    kontekst.fillRect(igrac.x, igrac.y, igrac.sirina, igrac.visina);
};

const pomeriIgraca = () => {
    if (tasteri["ArrowLeft"]) igrac.x -= igrac.brzina;
    if (tasteri["ArrowRight"]) igrac.x += igrac.brzina;

    igrac.x = Math.max(0, Math.min(560, igrac.x));
};

function glavnaPetlja() {

    if (krajIgre) {
        kontekst.fillStyle = "white";
        kontekst.font = "30px Arial";
        kontekst.fillText("🎉 Pobedio si 🎉", 200, 170);

        const sekunde = ((vremeKraja - vremePocetka) / 1000).toFixed(2);
        kontekst.font = "20px Arial";
        kontekst.fillText(`Vreme: ${sekunde} sekundi`, 165, 210);

        dugmePonovo.style.display = "inline-block";
        return;
    }

    kontekst.clearRect(0, 0, platno.width, platno.height);

    pomeriIgraca();

    if (Math.random() < 0.03) {
        objekti.push(kreirajObjekat());
    }

    objekti = pomeriObjekte(objekti);      
    objekti = ukloniVanEkrana(objekti);    
    objekti = obradiSudare(objekti);       

    nacrtajIgraca();
    nacrtajObjekte(objekti);               

    document.getElementById("score").textContent = `Rezultat: ${rezultat}`;

    if (rezultat >= 20) {
        krajIgre = true;
        vremeKraja = Date.now();
    }

    requestAnimationFrame(glavnaPetlja);
}

glavnaPetlja();
