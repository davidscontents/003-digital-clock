function startTime() {
    const today = new Date();
    let hour = today.getHours();
    let minute = today.getMinutes();
    let second = today.getSeconds();
    let day = today.toLocaleDateString("default", {weekday: "long"});
    let date = today.getDate();
    let month = today.toLocaleString("default", {month: "short"});
    let year = today.getFullYear();
    let session = checkSession(hour);

    if (hour > 12) {
        hour = hour - 12;
    }

    hour = checkTime(hour);
    minute = checkTime(minute);
    second = checkTime(second);

    document.querySelector(".container").classList.add("gradient-background");
    document.querySelector(".hour").innerHTML = hour;
    document.querySelector(".minute").innerHTML = minute;
    document.querySelector(".session").innerHTML = session;
    document.querySelector(".second").innerHTML = second;
    document.querySelector(".day").innerHTML = day;
    document.querySelector(".date").innerHTML = date;
    document.querySelector(".month").innerHTML = month;
    document.querySelector(".year").innerHTML = year;

    setTimeout(startTime, 1000);
}

function checkTime(n) {
    if (n < 10) {
        return "0" + n;
    } else {
        return n;
    }
}

function checkSession(n) {
    if (n > 12) {
        return "PM";
    } else {
        return "AM";
    }
}

startTime();