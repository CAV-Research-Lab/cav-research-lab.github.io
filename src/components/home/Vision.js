import React from 'react';
import '../../App.css';
import './Vision.css';

function Vision() {
  return (
    <div id="vision-grid-container">
      <div id="vision-content">
        <p className="section-kicker">Research Vision</p>
        <h2>Autonomous systems should be capable, explainable, and worthy of public trust.</h2>
        <p>
          UK law now asks a self-driving vehicle to be at least as safe as a careful and competent human driver.
          Millions of test miles cannot show that on their own, because the hardest situations are the ones a
          system has never seen.
        </p>
        <p>
          CAV-Lab works on the missing capability. We combine machine learning with explicit, checkable reasoning
          about rules, risk and other road users, and we develop the evidence that regulators and the public need
          before they can trust the result.
        </p>
      </div>
    </div>
  );
}

export default Vision;
