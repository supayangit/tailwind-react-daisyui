import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import NavBar from './components/NavBar/NavBar'
import PricingOptions from './components/PricingOptions/PricingOptions'
import ResultChart from './ResultChart/ResultChart'
import axios from 'axios'
import MarksChart from './MarksChart/MarksChart'

const pricingPromise = fetch('/pricingData.json').then(res => res.json());
const marksPromise = axios.get('/marksData.json');


function App() {

  return (
    <>
      <header>
        <NavBar></NavBar>
        {/* <DaisyNav></DaisyNav> */}
      </header>

      <main className='space-y-10'>
        <Suspense fallback={<span className="loading loading-ring loading-lg"></span>}>
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>

        <Suspense fallback={<span className="loading loading-ring loading-lg"></span>}>
        <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense>

        <ResultChart></ResultChart>
      </main>
    </>
  )
}

export default App
