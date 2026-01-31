import { db, auth } from "./firebaseconfig.js";
import { collection, addDoc, doc, updateDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const resumeForm = document.getElementById("resumeForm");
const editId = localStorage.getItem("editResumeId");

// If editId exists, pre-fill the form
if (editId) {
    const docRef = doc(db, "resumes", editId);
    getDoc(docRef).then((docSnap) => {
        if (docSnap.exists()) {
            const data = docSnap.data();
            document.getElementById("fullName").value = data.fullName;
            document.getElementById("email").value = data.email;
            document.getElementById("phone").value = data.phone;
            document.getElementById("summary").value = data.summary;
        }
    });
}

resumeForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!auth.currentUser) {
        alert("You must be logged in!");
        return;
    }

    const resumeData = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        summary: document.getElementById("summary").value,
        uid: auth.currentUser.uid,
        createdAt: new Date()
    };

    try {
        if (editId) {
            // Update existing resume
            const docRef = doc(db, "resumes", editId);
            await updateDoc(docRef, resumeData);
            alert("Resume updated successfully!");
            localStorage.removeItem("editResumeId");
        } else {
            // Add new resume
            await addDoc(collection(db, "resumes"), resumeData);
            alert("Resume added successfully!");
        }
        window.location = "index.html"; // Redirect to dashboard
    } catch (error) {
        console.error(error);
        alert("Error saving resume: " + error.message);
    }
});
