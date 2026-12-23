import React from 'react';
import './Independence.css';
import image from "../../assets/IMAGE (50).png"
export default function Independence(): React.ReactElement {
  return (
    <main className="page">
      <section className="hero">
        <h1>The Financial Independence Platform for Physicians</h1>
        <p>
          Doctors make so many sacrifices for the greater good, including their own financial
          wellbeing. Attend is a comprehensive digital finance platform designed to change that.
          Now you can take care of yourself as well as you take care of your patients.
        </p>
      </section>

      <div className="photo">
        <img src={image} alt="Smiling woman taking a selfie" />
      </div>
    </main>
  );
}