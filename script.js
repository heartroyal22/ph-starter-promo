// GANTI LINK DI BAWAH INI DENGAN TRACKING URL OFFER ADCLUB ANDA
const ADCLUB_OFFER_URL = "https://adclub.g2afse.com/click?pid=2286&offer_id=49&sub1=GOWOL";

function goToOffer() {
    const btn = document.getElementById("claimBtn");
    btn.innerText = "Redirecting to Official Page...";
    btn.style.opacity = "0.8";
    btn.disabled = true;

    setTimeout(function() {
        window.location.href = ADCLUB_OFFER_URL;
    }, 400);
}
