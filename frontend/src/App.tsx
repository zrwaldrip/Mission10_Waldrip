import './App.css'
import Bowlers from './Bowlers'

function Header() {
  return (
    <>
      <h1>Bowlers Page</h1>
      <h3>This page displays bowlers that come from an api</h3>
      <h3>Made by Zach Waldrip</h3>
    </>
  )
}

function App() {
  return (
    <>
      <Header />
      <Bowlers />
    </>
  )
}

export default App
