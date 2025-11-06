const { ButtonView } = window;

function App() {
  return (
    <div className="App">
      <ButtonView />
    </div>
  );
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = App;
} else {
  window.App = App;
}

