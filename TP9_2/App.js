import React, { useState, useEffect } from "react";
import { View } from "react-native";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import TasksScreen from "./screens/TasksScreen";
import { auth, db } from "./firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [taches, setTaches] = useState([]);

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setScreen("tasks");
    } catch (err) { console.error(err); }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setScreen("tasks");
    } catch (err) { console.error(err); }
  };

  const ajouterTache = async () => {
    try {
      await addDoc(collection(db, "taches"), { titre: "Nouvelle tâche", fait: false });
      lireTaches();
    } catch (err) { console.error(err); }
  };

  const lireTaches = async () => {
    const querySnapshot = await getDocs(collection(db, "taches"));
    const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setTaches(data);
  };

  if (screen === "login") {
    return <LoginScreen {...{ email, setEmail, password, setPassword, onLogin: login, goToRegister: () => setScreen("register") }} />;
  }

  if (screen === "register") {
    return <RegisterScreen {...{ email, setEmail, password, setPassword, onRegister: register, goToLogin: () => setScreen("login") }} />;
  }

  if (screen === "tasks") {
    return <TasksScreen {...{ taches, lireTaches, ajouterTache, onLogout: () => setScreen("login") }} />;
  }
}
