function javob () {
    const harorat = parseFloat(document.getElementById("harorat").value)
    const yomgir = document.getElementById("yomgir").checked
    let zal = document.getElementById("zal").checked
    const ha = document.getElementById("ha")
    const yoq = document.getElementById("yoq")
    ha.style.color = "black"
    yoq.style.color = "black"
if (zal) {
    ha.style.color = "green"
}
else if ( harorat >= 5 && harorat <= 30 && !yomgir) {
    yoq.style.color = "green"
} else {
    yoq.style.color = "red"
}
}



