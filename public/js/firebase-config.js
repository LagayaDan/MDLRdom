
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getVertexAI } from "/__/firebase/10.12.2/firebase-vertex-ai.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCqxZrco4u8FXacG9nYZ6iOviYlfr9Iw3U",
  authDomain: "mdlrlogisticph.firebaseapp.com",
  projectId: "mdlrlogisticph",
  storageBucket: "mdlrlogisticph.firebasestorage.app",
  messagingSenderId: "919553892131",
  appId: "1:919553892131:web:3bf86b1ce3321654b8b696"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export the Vertex AI service
export const vertexAI = getVertexAI(app);
console.log("Vertex AI service obtained.");
