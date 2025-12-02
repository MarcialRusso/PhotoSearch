import PhotoSearch from "./PhotoSearch";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Photo Search Exercise</h1>
      <p>
        Fetch and display photos from the API, and add a text input to filter
        them by title.
      </p>
      <PhotoSearch />
    </div>
  );
}

export default App;