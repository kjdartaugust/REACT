import React from 'react';

// Step 1: Class Component (WelcomeComponent)
class WelcomeComponent extends React.Component {
  render() {
    // Step 2: Use the prop instead of hardcoded text
    return (
      <h1 className="text-center text-4xl font-bold text-green-600 mt-20">
        {this.props.name} is awesome, React works!!!!
      </h1>
    );
  }
}

// Main App Functional Component
function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Step 3: Pass the prop (you can change the name anytime) */}
      <WelcomeComponent name="Codetrain Ghana" />
      
      {/* Bonus: Try multiple ones */}
      {/* <WelcomeComponent name="My React Skills" /> */}
      {/* <WelcomeComponent name="Grok & Homies" /> */}
    </div>
  );
}

export default App;
