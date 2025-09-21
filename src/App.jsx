
import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'
// import { add, diff, mult } from './utills/math/math'
const bottlesPromise = fetch('./bottles.json').then(res => res.json())

function App() {
//   const sum = add (2, 34)
//   const subs = diff(12, 4)
//   const gungol = mult(12, 4)
//  console.log(sum, subs, gungol)

// const bottles = [
//   {id : 1, name : 'Pink Nike Bottle', price : 250, color : 'pink'},
//   {id : 2, name : 'Pink Nike Bottle', price : 250, color : 'pink'},
//   {id : 3, name : 'Pink Nike Bottle', price : 250, color : 'pink'},
//   {id : 4, name : 'Pink Nike Bottle', price : 250, color : 'pink'},
// ]
  return (
    <>

      <h1>Buy Awesome Water Bottle</h1>
      <Suspense fallback={<h3>Bottles are Loading..</h3>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>

    </>
  )
}

export default App
