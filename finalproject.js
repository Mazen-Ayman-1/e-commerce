// mazen section 1
// //////////////////////////////////////////////////////////////////////////////////
// Toggle between Dark Mode and Light Mode
document.getElementById('theme-toggle').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    this.classList.toggle('dark-mode');
});

// Toggle between English and Arabic
document.getElementById('translate-btn').addEventListener('click', function() {
    if (this.classList.contains('lang-ar')) {
        // Switch to English
        document.documentElement.setAttribute('lang', 'en');
        document.querySelector('h1').textContent = 'ZARA';
        document.querySelectorAll('nav a')[0].textContent = 'Home';
        document.querySelectorAll('nav a')[1].textContent = 'Deals';
        document.querySelectorAll('nav a')[2].textContent = 'New Arrivals';
        document.querySelectorAll('nav a')[3].textContent = 'Packages';
        document.querySelectorAll('nav a')[4].textContent = 'Sign In';
        document.querySelector('.signup-button').textContent = 'Sign Up';
        document.querySelector('.ultimate-text').textContent = 'ULTIMATE';
        document.querySelector('.sale-word').textContent = 'SALE';
        document.querySelector('.sale-text p').textContent = 'NEW COLLECTION';
        document.querySelector('.shop-button').textContent = 'Shop Now';
        this.classList.remove('lang-ar');
    } else {
        // Switch to Arabic
        document.documentElement.setAttribute('lang', 'ar');
        document.querySelector('h1').textContent = 'zara';
        document.querySelectorAll('nav a')[0].textContent = 'الرئيسية';
        document.querySelectorAll('nav a')[1].textContent = 'عروض';
        document.querySelectorAll('nav a')[2].textContent = 'جديد';
        document.querySelectorAll('nav a')[3].textContent = 'الحزم';
        document.querySelectorAll('nav a')[4].textContent = 'تسجيل الدخول';
        document.querySelector('.signup-button').textContent = 'اشتراك';
        document.querySelector('.ultimate-text').textContent = 'النهائي';
        document.querySelector('.sale-word').textContent = 'تخفيضات';
        document.querySelector('.sale-text p').textContent = 'مجموعة جديدة';
        document.querySelector('.shop-button').textContent = 'تسوق الآن';
        this.classList.add('lang-ar');
    }
});



// //////////////////////////////////////////////////////////////////
//  section 2 mo khaled
let countdown_date=new Date
countdown_date.setDate(countdown_date.getDate()+4)
let timer = setInterval(update_counter,1000);
function update_counter()
{
    current = new Date().getTime();
    let distance=(countdown_date - current)/1000;
    if(distance <0)
{
    clearInterval(timer);
    return;
}
let days = Math.floor(distance/(60*60*24));
distance-=days * (60*60*24);
let hours = Math.floor(distance/ (60*60));
distance-=hours * (60*60);
let minutes = Math.floor(distance/ (60));
distance-=minutes * (60);
let seconds = Math.floor(distance);
if(days>9){
document.getElementById("day").innerHTML=days;
}
else {
    document.getElementById("day").innerHTML="0"+days;
}
if(hours>9){
document.getElementById("hour").innerHTML=hours;
}
else {
    document.getElementById("hour").innerHTML="0"+hours;
}
if(minutes>9){
document.getElementById("minute").innerHTML=minutes;
}
else {
    document.getElementById("minute").innerHTML="0" +minutes;
}
if(seconds>9){
document.getElementById("second").innerHTML=seconds;
}
else {
    document.getElementById("second").innerHTML="0"+seconds;
}
}
let slideIndex = 0;

function moveSlide(n) {
slideIndex += n;

const slides = document.querySelectorAll('.carousel-item');
if (slideIndex >= slides.length) {
slideIndex = 0;
} else if (slideIndex < 0) {
slideIndex = slides.length - 1;
}

showSlides();
}

function currentSlide(n) {
slideIndex = n - 1;
showSlides();
}

function showSlides() {
const slides = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.dot');

slides.forEach((slide, i) => {
slide.classList.remove('active');
slide.style.display = 'none';
});

slides[slideIndex].style.display = 'flex';
slides[slideIndex].classList.add('active');

const nextIndex1 = (slideIndex + 1) % slides.length;
const nextIndex2 = (slideIndex + 2) % slides.length;

slides[nextIndex1].style.display = 'flex';
slides[nextIndex2].style.display = 'flex';

dots.forEach((dot, i) => {
dot.classList.remove('active');
if (i === slideIndex) {
    dot.classList.add('active');
}
});
}
showSlides();
// //////////////////////////////////////////////////////////////////
// section 3 mo sherif
function openPage(pageName, element) {
    var i, tabcontent, tablinks;

    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    tablinks = document.getElementsByClassName("tablink");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].style.backgroundColor = "";
        tablinks[i].style.color = "black";
    }

    document.getElementById(pageName).style.display = "block";
    element.style.backgroundColor = "#666";
    element.style.color = "white";
}
document.getElementById("defaultOpen").click();
// ///////////////////////////////////////////////////////////////////////////////////////////////////////////
// section 4 mo sherif
function myfn(){
    let x=document.body;
    x.classList.toggle("darkmode");  
     }
     function handling(){
         var option=Document.getElementById("options");
         if (options.style.display === "grid") {
    options.style.display = "none";
  } else {
    options.style.display = "block";
  }
 // alert('option:${option}');
     }
     
 function toggleParagraph() {
     var para = document.getElementById("dd");
     if (para.style.display === "none") {
         para.style.display = "grid";
     } else {
         para.style.display = "none";
     }
 }

// /////////////////////////////////////////////////////////////////////
// section 5 mo ayman
function myfn() {
    document.body.classList.toggle("dark-mode");
}

function toggleParagraph() {
    var dd = document.getElementById("discd");
    if (dd.style.display === "none") {
        dd.style.display = "block";
    } else {
        dd.style.display = "none";
    }
}
// ///////////////////////////////////////////////////////////////////////////
// section 6 mm
function darkmode() {
    let x = document.body;
    x.classList.toggle("ground");
}

// ////////////////////////////////////////////////////////////
// section 7 abdo
function fun(){
    let x=document.body;
    x.classList.toggle("mode");
}
