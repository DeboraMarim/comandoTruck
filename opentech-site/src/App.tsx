import React from 'react';
import Header from './components/Header';
import './App.css';

// Importação das fontes
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        {/* Conteúdo principal será adicionado aqui */}
      </main>
    </div>
  );
}

export default App;
