const student = {
    name: "Байел",
    group: "SIT-K-26",
    grade: 85
};

document.querySelector(".name").textContent = student.name;
document.querySelector(".group").textContent = student.group;
document.querySelector(".grade").textContent = student.grade;

const status = document.querySelector(".status");

if (student.grade >= 60) {
    status.textContent = "Сдал";
    status.classList.add("passed");
} else {
    status.textContent = "Не сдал";
    status.classList.add("failed");
}