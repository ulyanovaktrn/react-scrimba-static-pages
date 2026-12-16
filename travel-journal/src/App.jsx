import { Header } from "./components/Header"
import { Entry } from "./components/Entry"
import placesInfo from "./assets/data"

function App() {

  return (
    <>
      <Header />
      <main className="container">
        {
          placesInfo.map(placeInfo => (
            <Entry
              key={placeInfo.id}
              {...placeInfo}
            />
          ))
        }
      </main>
    </>
  )
}

export default App
