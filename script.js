const sections = [
    'intro',
    'battle',
    'mountain',
    'sea',
    'date',
    'map',
    'esoteric',
    'cake',
    'profile',
    'story',
    'memories',
    'letter',
    'treasure'
];


/* ================= MUSIC ================= */

const bgm = document.getElementById('bgm');

bgm.volume = 0.35;

function toggleMusic() {

    if (bgm.paused) {

        bgm.play().catch(() => {});

        document.getElementById('music').textContent =
            '🔊 Music';

    } else {

        bgm.pause();

        document.getElementById('music').textContent =
            '🔇 Music';
    }
}


/* ================= NAVIGATION ================= */

function go(id) {

    sections.forEach(function(section) {

        const element =
            document.getElementById(section);

        if (element) {
            element.classList.add('hidden');
        }
    });


    const target =
        document.getElementById(id);

    if (!target) {
        console.error('Section tidak ditemukan:', id);
        return;
    }


    target.classList.remove('hidden');


    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });


    if (id === 'intro') {
        bgm.play().catch(() => {});
    }
}


/* ================= DATE ================= */

function checkDate() {

    let value =
        document
        .getElementById('dateInput')
        .value
        .trim()
        .replaceAll('-', '/');


    const message =
        document.getElementById('dateMsg');


    if (value === '27/11/2025') {

        message.className = 'success';

        message.textContent =
            '✓ Correct. The map has been unlocked.';


        setTimeout(function() {

            go('map');

        }, 700);

    } else {

        message.className = 'error';

        message.textContent =
            '✕ Coba ingat lagi tanggal pertama kita bertemu.';
    }
}


/* ================= ISLAND DATA ================= */

const islandData = {

    1: {
        name: 'Crater Island',

        quote:
            'Aku kagum sama caramu tetap bertahan, bahkan ketika hidup lagi nggak berjalan sesuai yang kamu mau.',

        extra:
            'Kamu mungkin nggak selalu cerita semuanya, tapi aku tahu ada banyak hal yang sudah kamu lewati.'
    },


    2: {
        name: 'Tropical Grove',

        quote:
            'Ada sesuatu dari caramu ngobrol yang bikin aku gampang nyaman.',

        extra:
            'Awalnya cuma ngobrol biasa, lama-lama malah jadi salah satu bagian yang aku tunggu.'
    },


    3: {
        name: 'Coral Reefs',

        quote:
            'Aku suka sisi kamu yang bisa bikin suasana jadi ringan tanpa harus berusaha terlalu keras.',

        extra:
            'Kadang satu cerita atau satu candaan dari kamu sudah cukup bikin aku ketawa lagi.'
    },


    4: {
        name: 'Lost Isle',

        quote:
            'Aku kagum sama kedewasaanmu. Kadang kamu terasa jauh lebih tenang daripada aku.',

        extra:
            'Kamu punya cara sendiri dalam menghadapi sesuatu, dan itu salah satu hal yang membuatku respect sama kamu.'
    },


    5: {
        name: 'Kohana Island',

        quote:
            'Aku suka ketika kamu mulai nyaman dan cerita banyak.',

        extra:
            'Dari yang awalnya cuek, ternyata kamu punya banyak cerita yang seru untuk didengar.'
    },


    6: {
        name: 'Ancient Jungle',

        quote:
            'Aku nyaman karena kamu bisa jadi tempat cerita tanpa membuat semuanya terasa berat.',

        extra:
            'Entah sadar atau tidak, obrolan kita sering jadi jeda kecil dari hari-hari yang melelahkan.'
    },


    7: {
        name: 'Esoteric Depths',

        quote:
            'Dan mungkin yang paling aku kagumi: kamu bisa menjadi dirimu sendiri.',

        extra:
            'Nggak harus selalu sempurna, nggak harus selalu kuat. Cukup jadi Ahmad yang aku kenal.'
    }
};


/* ================= ISLAND ================= */

let nextIsland = 1;


function island(number) {

    if (number !== nextIsland) {

        document.getElementById('mapMsg').textContent =
            '🔒 Belum bisa. Ikuti perjalanan sesuai nomor pulau.';

        return;
    }


    const data = islandData[number];


    document.getElementById('islandNum').textContent =
        'ISLAND ' + number;


    document.getElementById('islandName').textContent =
        data.name;


    document.getElementById('islandQuote').textContent =
        data.quote;


    document.getElementById('islandExtra').textContent =
        data.extra;


    document
        .getElementById('islandModal')
        .classList
        .remove('hidden');


    const islandButton =
        document.querySelector(
            '.island[data-n="' + number + '"]'
        );


    if (islandButton) {
        islandButton.classList.add('done');
    }


    moveBoat(number);

    nextIsland++;
}


/* ================= MAP BOAT ================= */

function moveBoat(number) {

    const positions = [

        [12, 79],
        [29, 39],
        [46, 73],
        [62, 32],
        [74, 79],
        [82, 53],
        [44, 23]

    ];


    const position =
        positions[number - 1];


    const boat =
        document.getElementById('mapboat');


    boat.style.left =
        position[0] + '%';


    boat.style.top =
        position[1] + '%';
}


/* ================= CLOSE ISLAND ================= */

function closeIsland() {

    document
        .getElementById('islandModal')
        .classList
        .add('hidden');


    if (nextIsland === 8) {

        setTimeout(function() {

            go('esoteric');

        }, 350);
    }
}


/* ================= SONG ================= */

function checkSong() {

    const value =
        document
        .getElementById('songInput')
        .value
        .trim()
        .toLowerCase()
        .replaceAll(' ', '')
        .replaceAll('-', '');


    const message =
        document.getElementById('songMsg');


    if (
        value === '7samudra' ||
        value === 'tujuhsamudra'
    ) {

        message.className = 'success';

        message.textContent =
            '✓ You remembered it.';


        setTimeout(function() {

            go('cake');

        }, 900);

    } else {

        message.className = 'error';

        message.textContent =
            '✕ Bukan itu... coba ingat lagu yang pernah kamu nyanyikan.';
    }
}


/* ================= CANDLE ================= */

let candles = 3;


function blow() {

    if (candles <= 0) {
        return;
    }


    candles--;


    const flames =
        document.getElementById('flames');


    const flameArray =
        flames.textContent
        .trim()
        .split(/\s+/);


    flameArray.pop();


    flames.textContent =
        flameArray.join(' ');


    document.getElementById('blowCount').textContent =
        'Lilin: ' + candles;


    if (candles === 0) {

        document.getElementById('cakeTitle').textContent =
            '✨ Wish granted.';


        document.getElementById('blowText').innerHTML =
            'Sekarang... waktunya melihat kenapa perjalanan ini dibuat untukmu.';


        const button =
            document.getElementById('blowBtn');


        button.textContent =
            '➡️ LANJUT';


        button.onclick = function() {

            go('profile');

        };
    }
}


/* ================= CONFETTI ================= */

function celebrate() {

    const symbols = [
        '✨',
        '❤️',
        '🎵',
        '🎉',
        '⭐',
        '🌹'
    ];


    for (let i = 0; i < 40; i++) {

        const item =
            document.createElement('span');


        item.textContent =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];


        item.style.position = 'fixed';

        item.style.left =
            Math.random() * 100 + 'vw';

        item.style.top = '100vh';

        item.style.fontSize =
            18 + Math.random() * 25 + 'px';

        item.style.zIndex = '99999';

        item.style.pointerEvents = 'none';

        item.style.transition =
            'transform 2.5s ease, opacity 2.5s ease';


        document.body.appendChild(item);


        requestAnimationFrame(function() {

            item.style.transform =
                'translateY(-' +
                (70 + Math.random() * 100) +
                'vh) rotate(' +
                (Math.random() * 720 - 360) +
                'deg)';

            item.style.opacity = 0;
        });


        setTimeout(function() {

            item.remove();

        }, 2600);
    }
}


/* ================= ENTER DATE ================= */

document
    .getElementById('dateInput')
    .addEventListener('keydown', function(e) {

        if (e.key === 'Enter') {
            checkDate();
        }

    });


/* ================= ENTER SONG ================= */

document
    .getElementById('songInput')
    .addEventListener('keydown', function(e) {

        if (e.key === 'Enter') {
            checkSong();
        }

    });


/* ================= IMAGE ERROR CHECK ================= */

document.querySelectorAll('img').forEach(function(img) {

    img.addEventListener('error', function() {

        console.error(
            'GAGAL MEMUAT FOTO:',
            img.getAttribute('src')
        );

        img.style.opacity = '0.35';
        img.alt =
            'Foto tidak ditemukan: ' +
            img.getAttribute('src');
    });

});


/* ================= VIDEO ERROR CHECK ================= */

document.querySelectorAll('video').forEach(function(video) {

    video.addEventListener('error', function() {

        console.error(
            'GAGAL MEMUAT VIDEO:',
            video.querySelector('source')?.getAttribute('src')
        );

    });

});