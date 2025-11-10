import React from 'react';
import './App.css';
import FeedbackForm from './components/FeedbackForm';
import ComplaintForm from './components/ComplaintForm';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Citizen Feedback and Complaint System</h1>
      </header>
      <main>
        <section>
          <h2>Submit Feedback</h2>
          <FeedbackForm />
        </section>
        <section>
          <h2>Submit Complaint</h2>
          <ComplaintForm />
        </section>
      </main>
    </div>
  );
}

export default App;
