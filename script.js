const root = document.documentElement;
colorIndex = 0;

allColors = [
    "#2c3e50",
    "#27ae60",
    "#3498db",
    "#e74c3c",
    "#9b59b6",
    "#f1c40f",
    "#1abc9c",
    "#34495e",
    "#8e44ad",
    "#d35400",
    "#2ecc71",
    "#95a5a6",
    "#e67e22",
    "#27ae60",
    "#2980b9",
    "#8e44ad",
    "#e74c3c",
    "#958548ff",
    "#86cdbfff",
    "#958f92ff",
    "#3d2248ff",
    "#9b74e4ff",
    "#84e6d0ff",
    "#ffd8bbff",
]

function changeThemeToDark() {
    root.style.setProperty('--text-color', '#fff');
    root.style.setProperty('--bg-color', '#2c3e50');
    root.style.setProperty('--btn-color', '#27ae60');
}


function changeThemeToLight() {
    root.style.setProperty('--text-color', '#2c3e50');
    root.style.setProperty('--bg-color', '#fff');
    root.style.setProperty('--btn-color', '#3498db');
}
function changeTheme() {
    root.style.setProperty('--btn-color', allColors[colorIndex]);
    colorIndex++;
    colorIndex = (colorIndex + 1) % allColors.length;
}