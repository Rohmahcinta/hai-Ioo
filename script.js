// =========================
// PINDAH SLIDE
// =========================

function nextSlide(n) {

    const aktif = document.querySelector(".slide.active");

    if (aktif) {
        aktif.classList.remove("active");
    }

    document.getElementById("slide" + n).classList.add("active");
}

let musikSudahMulai = false;

function playMusic(){

    const bgm = document.getElementById("bgm");

    if(!bgm) return;

    if(!musikSudahMulai){

        bgm.volume = 0.5;

        bgm.play().catch(function(err){
            console.log(err);
        });

        musikSudahMulai = true;

    }

}

// =========================
// QUIZ
// =========================

function cekJawaban(benar) {

    const hasil = document.getElementById("hasil");

    if (benar) {

        hasil.innerHTML = "🥹 Yeayy... Kamu masih inget ternyata 🤍";

        setTimeout(() => {

            nextSlide(3);

        }, 1800);

    } else {

        hasil.innerHTML = "😂 WKWKWK Salah, coba lagi yaa.";

    }

}


// =========================
// PUZZLE
// =========================

let jumlahTerbuka = 0;

function buka(kotak) {

    if (kotak.classList.contains("open")) return;

    kotak.classList.add("open");

    jumlahTerbuka++;

    if (jumlahTerbuka === 4) {

        document.getElementById("pesanPuzzle").innerHTML =
            "🥹 Masih inget foto ini...?";

        setTimeout(() => {

            document.getElementById("btnPuzzle").style.display = "block";

        }, 1200);

    }
}

const media = [

"assets/foto1.jpg",

"assets/foto2.jpg",

"assets/foto3.jpg",

"assets/foto4.jpg",

"assets/foto5.jpg",

"assets/foto6.jpg",

"assets/chat.jpg",

"assets/video1.mp4",

"assets/video2.mp4"

];

let mediaIndex = 0;

function tampilMedia(){

    const img = document.getElementById("albumImage");
    const video = document.getElementById("albumVideo");
    const source = document.getElementById("videoSource");

    document.getElementById("counter").innerHTML =
        (mediaIndex + 1) + " / " + media.length;

    if(media[mediaIndex].endsWith(".mp4")){

        img.style.display = "none";
        video.style.display = "block";

        source.src = media[mediaIndex];

        video.load();
        video.play();

    }else{

        video.pause();

        video.style.display = "none";

        img.style.display = "block";

        img.src = media[mediaIndex];

    }

}

function nextMedia(){

    if(mediaIndex < media.length-1){

        mediaIndex++;

        tampilMedia();

    }else{

        nextSlide(17);

    }

}

function prevMedia(){

    if(mediaIndex > 0){

        mediaIndex--;

        tampilMedia();

    }

}
function endingAnimation(){
     loveRain();

    fadeOutMusic();

    const ending = document.getElementById("ending");

    ending.classList.add("show");

    ending.animate([
        {
            opacity:0,
            transform:"scale(.8)"
        },
        {
            opacity:1,
            transform:"scale(1)"
        }
    ],{
        duration:600,
        easing:"ease"
    });

    document.body.style.transition="1s";
    document.body.style.opacity="0";

   setTimeout(()=>{

    const ending = document.getElementById("ending");

    ending.innerHTML = `
        <h1>🤍🩵</h1>
        <h2>See You Again</h2>
        <p>
            Thank you for opening this little memory.<br>
            Semoga kamu selalu bahagia. 🤍
        </p>
    `;

},3500);

}

function resetWebsite(){

    // kembali ke slide pertama
   const aktif = document.querySelector(".slide.active");

if(aktif){

aktif.classList.remove("active");

}
    document.getElementById("slide1").classList.add("active");

    // tutup ending
    document.getElementById("ending").classList.remove("show");

    // reset puzzle
    jumlahTerbuka = 0;

    document.querySelectorAll(".kotak").forEach(k=>{
        k.classList.remove("open");
    });

    document.getElementById("btnPuzzle").style.display="none";

    document.getElementById("pesanPuzzle").innerHTML="";

    // reset album
    mediaIndex = 0;
    tampilMedia();

    // reset video
    const video = document.getElementById("albumVideo");
    video.pause();
    video.currentTime = 0;

    const bgm = document.getElementById("bgm");

    if(bgm){
    bgm.pause();
    bgm.currentTime = 0;
    }

    musikSudahMulai = false;    

    document.body.style.opacity="1";

}

window.onload = function(){

    tampilMedia();

    const albumVideo = document.getElementById("albumVideo");

    if(albumVideo){

        albumVideo.addEventListener("ended",function(){

            if(mediaIndex < media.length-1){

                nextMedia();

            }else{

                nextSlide(17);

            }

        });

    }

}

function fadeOutMusic(){

    const bgm = document.getElementById("bgm");

    if(!bgm) return;

    let volume = bgm.volume;

    const fade = setInterval(function(){

        if(volume > 0.05){

            volume -= 0.05;

            bgm.volume = volume;

        }else{

            clearInterval(fade);

            bgm.pause();

            bgm.currentTime = 0;

            bgm.volume = 0.5; // kembalikan volume normal

        }

    },200);

}

function loveRain(){

    const container = document.getElementById("loveRain");

    const emoji = ["🤍","🩵"];

    for(let i=0;i<80;i++){

        setTimeout(()=>{

            const love=document.createElement("div");

            love.className="love";

            love.innerHTML=emoji[Math.floor(Math.random()*emoji.length)];

            love.style.left=Math.random()*100+"vw";

            love.style.animationDuration=(3+Math.random()*3)+"s";

            love.style.fontSize=(20+Math.random()*30)+"px";

            container.appendChild(love);

            setTimeout(()=>{

                love.remove();

            },6000);

        },i*60);

    }

}

function startLove(){

    const area=document.getElementById("loveRain");

    setInterval(()=>{

        const love=document.createElement("div");

        love.className="love";

        love.innerHTML=Math.random()>0.5?"🤍":"🩵";

        love.style.left=Math.random()*100+"vw";

        love.style.fontSize=(20+Math.random()*25)+"px";

        love.style.animationDuration=(5+Math.random()*3)+"s";

        area.appendChild(love);

        setTimeout(()=>{

            love.remove();

        },8000);

    },500);

}

function startBalloon(){

    const area=document.getElementById("balloonContainer");

    const balon=["🎈","🎈","🎈"];

    setInterval(()=>{

        const b=document.createElement("div");

        b.className="balloon";

        b.innerHTML=balon[Math.floor(Math.random()*balon.length)];

        b.style.left=Math.random()*100+"vw";

        b.style.animationDuration=(8+Math.random()*4)+"s";

        area.appendChild(b);

        setTimeout(()=>{

            b.remove();

        },12000);

    },1500);

}

function startSparkle(){

    const area=document.getElementById("sparkleContainer");

    for(let i=0;i<40;i++){

        const s=document.createElement("div");

        s.className="sparkle";

        s.innerHTML="✨";

        s.style.left=Math.random()*100+"vw";

        s.style.top=Math.random()*100+"vh";

        s.style.animationDelay=Math.random()*2+"s";

        area.appendChild(s);

    }

}

