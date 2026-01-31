import { db, auth } from "./firebaseconfig.js";
import { collection, getDocs, deleteDoc, doc, query, where } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const resumeList = document.getElementById("resumeList");

async function fetchResumes() {
    if (!auth.currentUser) return;

    const q = query(collection(db, "resumes"), where("uid", "==", auth.currentUser.uid));
    const querySnapshot = await getDocs(q);

    resumeList.innerHTML = ""; // Clear previous list
    querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const id = docSnap.id;

        const card = document.createElement("div");
        card.classList.add("col-md-4");
        card.innerHTML = `
            <div class="card shadow-sm">
                <div class="card-body">
                    <h5 class="card-title">${data.fullName}</h5>
                    <p class="card-text">${data.summary.substring(0, 60)}...</p>
                    <button class="btn btn-sm btn-primary me-2" onclick="editResume('${id}')">Edit</button>
                    <button class="btn btn-sm btn-danger me-2" onclick="deleteResume('${id}')">Delete</button>
                    <button class="btn btn-sm btn-success" onclick="previewResume(${JSON.stringify(data).replaceAll('"','&quot;')})">Preview</button>
                </div>
            </div>
        `;
        resumeList.appendChild(card);
    });
}

// Delete Resume
window.deleteResume = async function(id) {
    if (confirm("Are you sure you want to delete this resume?")) {
        await deleteDoc(doc(db, "resumes", id));
        fetchResumes();
    }
};

// Edit Resume
window.editResume = function(id) {
    localStorage.setItem("editResumeId", id);
    window.location = "resume.html";
};

// Preview Resume
window.previewResume = function(data) {
    localStorage.setItem("previewResume", JSON.stringify(data));
    window.location = "preview.html";
};

auth.onAuthStateChanged((user) => {
    if (user) fetchResumes();
    else window.location = "login.html"; // Redirect if not logged in
});

// After fetching resumes
querySnapshot.forEach((docSnap, index) => {
    const data = docSnap.data();
    const id = docSnap.id;

    const card = document.createElement("div");
    card.classList.add("col-md-4", "animate__animated");
    card.innerHTML = `
        <div class="card shadow-sm">
            <div class="card-body">
                <h5 class="card-title">${data.fullName}</h5>
                <p class="card-text">${data.summary.substring(0, 60)}...</p>
                <button class="btn btn-sm btn-primary me-2" onclick="editResume('${id}')">Edit</button>
                <button class="btn btn-sm btn-danger me-2" onclick="deleteResume('${id}')">Delete</button>
                <button class="btn btn-sm btn-success" onclick="previewResume(${JSON.stringify(data).replaceAll('"','&quot;')})">Preview</button>
            </div>
        </div>
    `;
    resumeList.appendChild(card);

    // GSAP animation: fade in and slide up
    gsap.from(card, { duration: 0.8, opacity: 0, y: 30, delay: index * 0.1 });
});import gsap from "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.14.0/gsap.min.js";

querySnapshot.forEach((docSnap, index) => {
    const card = document.createElement("div");
    card.classList.add("col-md-4", "animate__animated", "animate__fadeInUp");
    // ...card innerHTML as before
    resumeList.appendChild(card);

    // GSAP stagger animation
    gsap.from(card, { duration: 0.8, opacity: 0, y: 40, delay: index * 0.1 });
});

resumeList.innerHTML = "";
querySnapshot.forEach((docSnap, index) => {
    const data = docSnap.data();
    const id = docSnap.id;

    const card = document.createElement("div");
    card.classList.add("col-md-4", "animate__animated", "animate__fadeInUp");
    card.innerHTML = `
        <div class="card shadow-sm" style="background: linear-gradient(135deg, #6a11cb, #2575fc); color: white;">
            <div class="card-body">
                <h5 class="card-title">${data.fullName}</h5>
                <p class="card-text">${data.summary.substring(0, 60)}...</p>
                <button class="btn btn-sm btn-light me-2" onclick="editResume('${id}')">Edit</button>
                <button class="btn btn-sm btn-danger me-2" onclick="deleteResume('${id}')">Delete</button>
                <button class="btn btn-sm btn-success" onclick="previewResume(${JSON.stringify(data).replaceAll('"','&quot;')})">Preview</button>
            </div>
        </div>
    `;
    resumeList.appendChild(card);

    gsap.from(card, { duration: 0.8, opacity: 0, y: 40, delay: index * 0.1 });
});
