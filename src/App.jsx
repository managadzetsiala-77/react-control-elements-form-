import { useState } from "react";

const App = () => {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    setName("")
    setSurname("")
  }

  return (
    <div>
      <div>
        <form onsSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">name:</label>
            <input
              type="text"
              name="name"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="surname">surname:</label>
            <input
              type="text"
              id="surname"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
            />
          </div>
          <button>submit</button>
        </form>
      </div>
      <h2>this is name: {name}</h2>
      <h2>this is surname: {surname}</h2>
    </div>
  );
};

export default App;
