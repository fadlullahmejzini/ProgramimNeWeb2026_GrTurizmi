
/* =========================================
   n'KOSOVË - INFORMACIONET TURISTIKE
========================================= */

const destinations = {

    prizreni: {
        title: "Prizreni",
        subtitle: "Qyteti historik dhe kulturor i Kosovës",
        location: "Prizren, Kosova jugore",
        image: "images/prizreni.jpg",
        category: "Turizëm kulturor dhe historik",
        duration: "1–2 ditë",

        description: `
            Prizreni është një nga qytetet më të njohura dhe më
            të bukura të Kosovës. Ai shtrihet përgjatë lumit
            Lumbardh dhe njihet për arkitekturën tradicionale,
            historinë e pasur dhe trashëgiminë kulturore.
            Qyteti ofron një kombinim të veçantë të monumenteve
            historike, jetës urbane, gastronomisë dhe mikpritjes
            tradicionale. Prizreni është zgjedhje ideale për
            turistët që dëshirojnë të zbulojnë kulturën dhe
            historinë e Kosovës.
        `,

        attractions: [
            "Kalaja e Prizrenit – monument historik me pamje panoramike mbi qytet.",
            "Shadërvani – sheshi kryesor, i rrethuar me kafene dhe objekte tradicionale.",
            "Xhamia e Sinan Pashës – monument i rëndësishëm i arkitekturës osmane.",
            "Ura e Gurit – një nga simbolet historike të qytetit.",
            "Kompleksi i Lidhjes Shqiptare të Prizrenit – vend me rëndësi historike kombëtare."
        ],

        activities: [
            "Shëtitje në qendrën historike të qytetit.",
            "Vizitë në Kalanë e Prizrenit.",
            "Vizitë në muze dhe monumente kulturore.",
            "Provimi i ushqimeve tradicionale.",
            "Fotografim i qytetit dhe peizazheve nga kalaja.",
            "Pjesëmarrje në aktivitete kulturore dhe festivalin DokuFest."
        ],

        bestTime: `
            Pranvera dhe vjeshta janë shumë të përshtatshme për
            shëtitje. Vera është gjithashtu periudhë e mirë për
            vizita kulturore dhe aktivitete në qytet, por mund
            të ketë temperatura më të larta.
        `,

        tips: [
            "Përdorni këpucë të rehatshme për të vizituar qendrën historike.",
            "Planifikoni kohë për ngjitjen drejt Kalasë.",
            "Provoni ushqimet tradicionale në restorantet lokale.",
            "Respektoni rregullat e vizitës në objektet fetare.",
            "Gjatë verës merrni me vete ujë dhe mbrojtje nga dielli."
        ]
    },

    rugova: {
        title: "Gryka e Rugovës",
        subtitle: "Një nga mrekullitë natyrore të Kosovës",
        location: "Pejë, Kosova perëndimore",
        image: "images/rugova.jpg",
        category: "Turizëm malor dhe aventurë",
        duration: "1–2 ditë",

        description: `
            Gryka e Rugovës ndodhet pranë qytetit të Pejës dhe
            është një ndër atraksionet natyrore më të rëndësishme
            të Kosovës. Ajo karakterizohet nga shkëmbinj të lartë,
            peizazhe malore, lumi Lumbardh dhe natyrë e pasur.
            Rugova është pjesë e rajonit të Bjeshkëve të Nemuna
            dhe tërheq turistë që pëlqejnë aventurat, ecjet malore
            dhe pushimin në natyrë.
        `,

        attractions: [
            "Kanioni i Rugovës – peizazh madhështor me shkëmbinj të lartë.",
            "Ura e Gurit – një pikë e njohur turistike në zonën e Rugovës.",
            "Lumi Lumbardh – lumë malor me ujë të rrjedhshëm.",
            "Ura Tibetiane – atraksion për adhuruesit e aventurave.",
            "Liqeni i Leqinatit – liqen malor me peizazhe të veçanta."
        ],

        activities: [
            "Ecje malore në shtigje të përshtatshme.",
            "Via Ferrata me udhërrëfyes dhe pajisje sigurie.",
            "Ngjitje në shkëmbinj.",
            "Fotografim i natyrës dhe kanionit.",
            "Kamping në zona të përshtatshme.",
            "Vizita në bujtina dhe restorante tradicionale."
        ],

        bestTime: `
            Vera është periudha më e përshtatshme për ecje,
            eksplorim dhe aktivitete aventureske. Pranvera dhe
            vjeshta ofrojnë gjithashtu peizazhe të bukura.
            Në dimër duhet kontrolluar gjendja e rrugëve dhe moti.
        `,

        tips: [
            "Merrni këpucë të përshtatshme për ecje malore.",
            "Kontrolloni parashikimin e motit para udhëtimit.",
            "Për aktivitetet aventureske përdorni udhërrëfyes profesionistë.",
            "Merrni ujë dhe ushqim për rrugë.",
            "Mos lini mbeturina në natyrë."
        ]
    },

    brezovica: {
        title: "Brezovica",
        subtitle: "Destinacion malor në zemër të Sharrit",
        location: "Shtërpcë, Kosova jugore",
        image: "images/brezovica.jpg",
        category: "Turizëm malor dhe sportiv",
        duration: "1–2 ditë",

        description: `
            Brezovica është një nga destinacionet më të njohura
            malore të Kosovës. Ajo gjendet në Malet e Sharrit dhe
            është e njohur për qendrën e skijimit dhe peizazhet
            alpine. Gjatë dimrit vizitohet nga adhuruesit e
            sporteve dimërore, ndërsa gjatë verës ofron mundësi
            për shëtitje, eksplorim të natyrës dhe pushim në ajër
            të pastër.
        `,

        attractions: [
            "Qendra e Skijimit – vendi kryesor për sportet dimërore.",
            "Malet e Sharrit – peizazhe alpine dhe natyrë malore.",
            "Livadhet alpine – zona të bukura për pushim dhe fotografim.",
            "Pyjet malore – hapësira për shëtitje në natyrë.",
            "Peizazhet panoramike – pamje të maleve dhe luginave."
        ],

        activities: [
            "Skijim dhe snowboard gjatë sezonit dimëror.",
            "Ecje malore gjatë verës.",
            "Fotografim i peizazheve natyrore.",
            "Çiklizëm malor në shtigje të përshtatshme.",
            "Pushim në bujtina dhe restorante malore."
        ],

        bestTime: `
            Dhjetori deri në mars mund të jetë periudhë e
            përshtatshme për skijim, varësisht nga bora dhe
            kushtet atmosferike. Për ecje malore rekomandohen
            muajt e ngrohtë, veçanërisht maji deri në shtator.
        `,

        tips: [
            "Kontrolloni gjendjen e borës dhe funksionimin e skilifteve.",
            "Përdorni pajisje të përshtatshme për skijim.",
            "Rezervoni akomodimin paraprakisht gjatë sezonit dimëror.",
            "Merrni veshje të ngrohta.",
            "Mos dilni jashtë shtigjeve të sigurta pa përgatitje."
        ]
    },

    mirusha: {
        title: "Ujëvarat e Mirushës",
        subtitle: "Peizazh i veçantë me liqene dhe ujëvara",
        location: "Rajoni i Klinës, Malishevës dhe Rahovecit",
        image: "images/mirusha.jpg",
        category: "Turizëm natyror dhe rekreativ",
        duration: "3–5 orë",

        description: `
            Ujëvarat e Mirushës janë një nga bukuritë më të
            veçanta natyrore të Kosovës. Lumi Mirusha ka formuar
            një kanion me ujëvara dhe liqene natyrore të
            njëpasnjëshme. Zona është e njohur për formacionet
            shkëmbore, biodiversitetin dhe pamjet mbresëlënëse.
            Është destinacion i përshtatshëm për turistët që
            dëshirojnë të kalojnë kohë në natyrë dhe të fotografojnë
            peizazhe të veçanta.
        `,

        attractions: [
            "Kanioni i Mirushës – formacion natyror i krijuar nga lumi.",
            "Ujëvarat – rrjedha ujore që lidhin liqenet natyrore.",
            "Liqenet e Mirushës – liqene të formuara në shkëmbinj gëlqerorë.",
            "Shkëmbinjtë e kanionit – formacione natyrore interesante.",
            "Bimësia përreth – ambient i pasur natyror."
        ],

        activities: [
            "Ecje dhe eksplorim i shtigjeve.",
            "Fotografim i ujëvarave dhe liqeneve.",
            "Vëzhgim i natyrës.",
            "Pushim në zona të përshtatshme.",
            "Vizitë edukative për të mësuar rreth natyrës."
        ],

        bestTime: `
            Pranvera dhe vera janë periudha të përshtatshme për
            vizitë. Pas reshjeve të shiut rrjedha e ujit mund të
            jetë më e fuqishme, prandaj duhet treguar kujdes.
        `,

        tips: [
            "Vishni këpucë që nuk rrëshqasin.",
            "Kujdes nga shkëmbinjtë e lagësht.",
            "Mos u afroni pranë skajeve të rrezikshme.",
            "Mos notoni në vende ku siguria nuk është e garantuar.",
            "Mos lini mbeturina në parkun natyror."
        ]
    },

    gadime: {
        title: "Shpella e Gadimes",
        subtitle: "Bota e veçantë e kristaleve nëntokësore",
        location: "Gadime e Ulët, Lipjan",
        image: "images/gadime.jpg",
        category: "Turizëm natyror dhe speleologjik",
        duration: "Rreth 30–60 minuta",

        description: `
            Shpella e Gadimes, e njohur edhe si Shpella e
            Mermertë, është një monument i veçantë natyror
            në Kosovë. Ajo u zbulua në vitin 1966 dhe njihet
            për kristalet e aragonitit dhe formacionet e
            ndryshme gjeologjike. Brenda saj gjenden
            stalaktite, stalagmite dhe galeri nëntokësore
            që krijojnë një pamje të veçantë për vizitorët.
        `,

        attractions: [
            "Kristalet e aragonitit – formacione minerale të rralla.",
            "Stalaktitet – formacione që varen nga tavani i shpellës.",
            "Stalagmitet – formacione që ngrihen nga dyshemeja.",
            "Galeritë nëntokësore – korridore natyrore për eksplorim.",
            "Formacionet gjeologjike – dëshmi të proceseve natyrore."
        ],

        activities: [
            "Vizitë në hapësirat e hapura për turistë.",
            "Mësim për gjeologjinë dhe formimin e shpellave.",
            "Vizitë edukative për nxënës dhe studentë.",
            "Fotografim aty ku lejohet.",
            "Eksplorim me udhërrëfyes."
        ],

        bestTime: `
            Shpella është interesante gjatë gjithë vitit, pasi
            ambienti nëntokësor ka kushte relativisht të
            qëndrueshme. Vizita duhet planifikuar sipas orarit
            dhe mundësisë së hyrjes për turistët.
        `,

        tips: [
            "Merrni një xhaketë pasi brenda mund të jetë freskët.",
            "Vishni këpucë të rehatshme.",
            "Respektoni udhëzimet e personelit.",
            "Mos prekni kristalet dhe formacionet natyrore.",
            "Kontrolloni orarin dhe mundësinë e vizitës para nisjes."
        ]
    },

    novoberde: {
        title: "Kalaja e Novobërdës",
        subtitle: "Dëshmi e rëndësishme e historisë mesjetare",
        location: "Novobërdë, Kosova lindore",
        image: "images/novoberde.jpg",
        category: "Turizëm historik dhe kulturor",
        duration: "2–3 orë",

        description: `
            Kalaja e Novobërdës është një nga monumentet
            historike më të rëndësishme të Kosovës. Ajo lidhet
            me qytetin mesjetar të Novobërdës, i cili ishte i
            njohur për minierat e argjendit dhe pasuritë
            minerare. Kalaja është ndërtuar në një pozitë
            strategjike dhe përbëhet nga pjesa e sipërme dhe
            ajo e poshtme. Muret, kullat dhe mbetjet historike
            e bëjnë këtë vend të rëndësishëm për turizmin
            kulturor dhe edukativ.
        `,

        attractions: [
            "Kalaja e Sipërme – pjesa kryesore e fortifikimit mesjetar.",
            "Kalaja e Poshtme – pjesë e qytetit të dikurshëm.",
            "Kullat mbrojtëse – elemente të rëndësishme të arkitekturës së kalasë.",
            "Muret historike – dëshmi e sistemit mbrojtës.",
            "Peizazhet përreth – pamje panoramike të rajonit."
        ],

        activities: [
            "Vizitë në monumentin historik.",
            "Fotografim i mureve dhe peizazheve.",
            "Mësim për historinë mesjetare të Kosovës.",
            "Shëtitje në zonën përreth.",
            "Vizitë edukative dhe kulturore."
        ],

        bestTime: `
            Pranvera, vera dhe vjeshta janë periudha të
            përshtatshme për vizitë, veçanërisht gjatë ditëve
            me mot të thatë.
        `,

        tips: [
            "Vishni këpucë të përshtatshme për terren kodrinor.",
            "Kujdes gjatë ecjes pranë mureve historike.",
            "Mos u ngjitni në pjesë të dëmtuara të monumentit.",
            "Merrni ujë me vete gjatë vizitës.",
            "Respektoni monumentin dhe mos dëmtoni strukturat historike.",
            "Informohuni paraprakisht për mundësinë e vizitës."
        ]
    }

};


/* =====================================
   SHFAQJA E INFORMACIONEVE
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const id = params.get("destinacioni");

    const destination = destinations[id];

    const hero = document.getElementById("detailHero");
    const title = document.getElementById("detailTitle");
    const subtitle = document.getElementById("detailSubtitle");
    const location = document.getElementById("detailLocation");
    const content = document.getElementById("detailContent");

    if (!destination) {

        document.title = "Destinacioni nuk u gjet | n'KOSOVË";

        title.textContent = "Destinacioni nuk u gjet";
        subtitle.textContent = "Ju lutemi zgjidhni një destinacion nga lista.";
        location.textContent = "";

        content.innerHTML = `
            <div class="not-found">
                <h2>Ky destinacion nuk ekziston!</h2>
                <p>Kthehuni te lista dhe zgjidhni një destinacion tjetër.</p>
                <a href="destinacionet.html" class="btn btn-primary">
                    Shiko destinacionet
                </a>
            </div>
        `;

        return;
    }

    document.title = destination.title + " | n'KOSOVË";

    title.textContent = destination.title;
    subtitle.textContent = destination.subtitle;
    location.textContent = "📍 " + destination.location;

    hero.style.backgroundImage =
        `url("${destination.image}")`;

    function createList(items) {
        return items.map(item => `<li>${item}</li>`).join("");
    }

    content.innerHTML = `

        <div class="detail-facts">

            <div class="fact-card">
                <span class="fact-icon">📍</span>
                <div>
                    <h3>Vendndodhja</h3>
                    <p>${destination.location}</p>
                </div>
            </div>

            <div class="fact-card">
                <span class="fact-icon">🏷️</span>
                <div>
                    <h3>Kategoria</h3>
                    <p>${destination.category}</p>
                </div>
            </div>

            <div class="fact-card">
                <span class="fact-icon">🕒</span>
                <div>
                    <h3>Koha e rekomanduar</h3>
                    <p>${destination.duration}</p>
                </div>
            </div>

        </div>

        <section class="detail-section">

            <h2>Rreth këtij destinacioni</h2>

            <p>${destination.description}</p>

        </section>

        <section class="detail-section">

            <h2>📌 Çfarë mund të vizitoni?</h2>

            <ul class="detail-list">
                ${createList(destination.attractions)}
            </ul>

        </section>

        <section class="detail-section">

            <h2>🌄 Aktivitetet për turistët</h2>

            <ul class="detail-list">
                ${createList(destination.activities)}
            </ul>

        </section>

        <section class="detail-section best-time">

            <h2>☀️ Koha më e mirë për vizitë</h2>

            <p>${destination.bestTime}</p>

        </section>

        <section class="detail-section tourist-tips">

            <h2>💡 Këshilla për turistët</h2>

            <ul class="detail-list">
                ${createList(destination.tips)}
            </ul>

        </section>

    `;

});
