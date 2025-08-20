import React from "react";
import { db } from "../firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
} from "firebase/firestore";

const CRUD = () => {
 
    // Add Data through Add Doc
  const addUser = async () => {
    try {
      await addDoc(collection(db, "users"), {
        name: "Hafsa",
        age: 16,
        gender: "female",
      });
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  // Add Data through Set Doc

  const addUserWithID = async () => {
    try {
      await setDoc(doc(db, "passengers", "passenger01"), {
        name: "Harsh",
        age: 45,
      });
      alert("Added Successfully!");
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  // Get Data through Get Doc
  const getData = async () => {
    const snapshot = await getDoc(doc(db, "users", "A2SXZkH2yxOxxROOv7uh"));

    if (snapshot.exists()) {
      alert("Get Successfully!");
      console.log(snapshot.data());
    } else {
      alert("No such document exist!");
      console.log("No such document exist!");
    }
  };

  // Get Data through Get Docs

  const getAllData = async () => {
    try {
      const snapshott = await getDocs(collection(db, "passengers"));
      snapshott.forEach((doc) => {
        console.log(doc.id, "=>", doc.data());
      });
    } catch (error) {
      console.log(error);
    }
  };

  //   Update Data
 const updateData = async () => {
  try {
    await updateDoc(doc(db, "users", "A2SXZkH2yxOxxROOv7uh"), {
      name: "Fatima",
    });
    alert("Updated Successfully!");
  } catch (error) {
    console.log("Error updating doc: ", error);
  }
};

//   Delete Data
const deleteData = async () => {
  try {
    await deleteDoc(doc(db, "users", "A2SXZkH2yxOxxROOv7uh"));
    alert("Deleted Successfully!");
  } catch (error) {
    console.log("Error deleting doc: ", error);
  }
};

  return (
    <>
      <button onClick={addUser}>Add Data</button>
      <button onClick={addUserWithID}>Set Doc </button>
      <button onClick={getData}>Get Data </button>
      <button onClick={getAllData}>Get All Data </button>
      <button onClick={updateData}>Update </button>
      <button onClick={deleteData}>Delete Data </button>
    </>
  );
};

export default CRUD;