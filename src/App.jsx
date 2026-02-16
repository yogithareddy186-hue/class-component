import React, { Component } from "react";
import "./App.css";

class App extends Component {
  render() {
    return (
      <div className="app">
        <div className="profile-card">
          <img
            src="c:\Users\RELA YOGITHA\Downloads\user.png"
            alt="Profile"
            className="profile-img"
          />

          <h2 className="name">Yogitha Reddy</h2>
          <p className="role">Frontend Developer</p>

          <p className="bio">
            Passionate about building clean and user-friendly web applications
            using React.
          </p>

          <div className="socials">
            <a href="#">LinkedIn</a>
            <a href="#">GitHub</a>
            <a href="#">Instagram</a>
          </div>

          <button className="btn">Contact Me</button>
        </div>
      </div>
    );
  }
}

export default App;
