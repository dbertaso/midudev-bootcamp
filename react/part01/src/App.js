import './App.css'
import Mensaje from './components/Mensaje'
import Descripcion from './components/Descripcion'

const App = () => {
  return (
    <>
      <div className="App">
        <Mensaje color="blue" message="Estamos haciendo una app" />
        <Mensaje color="green" message="En React" />
        <Mensaje color="purple" message="Con props" />
      </div>
      <section className="App">
        <Descripcion />
      </section>
    </>
  )
}

export default App
