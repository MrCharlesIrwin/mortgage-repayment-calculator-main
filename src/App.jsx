import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [price, setPrice] = useState()
  const [termYears,settermYears ] = useState(0)
  const [rate,setRate ] = useState(0)
  const [result,setResult] = useState()
  const [show,setShow] = useState(false)

  const handPriceChange = (e) => {
    return setPrice(e.target.value)
  }
  
  const handTermChange = (e) => {
    setTerm(e.target.value)
  }

  const handRateChange = (e) => {
    return setRate(e.target.value)
  }

  const handSubmit = (e) => {
    event.preventDefault()
    setShow(true)
  setResult(price + rate)
  console.log(rate + price)
  }

  return (
    <>
      <main>
        <section>
         <div className='mortgageCalcHeader'>
          <h1>Mortgage Calculator</h1>
          <button>Clear All</button>
         </div>

         <form action="#" onSubmit={handSubmit}>          
          <div>
            <label htmlFor='number'>Mortgage Amount</label>
            <input type="number" name='number' placeholder={price}
            onChange={handPriceChange}/>
            </div>

            <div>
            <label htmlFor='number'>Mortgage Term</label>
            <input type="number" onChange={handTermChange} name='number' defaultValue={termYears} />
            </div>

            <div>
            <label htmlFor='number'>Interest Rate</label>
            <input type="number" onChange={handRateChange} name='number' defaultValue={rate}/>
            </div>

            <fieldset>
              <legend>Mortgage Type</legend>
              <div>
                <input type='radio' name='radio' defaultChecked  id='radio'/>
                <label htmlFor='radio' >Repayment</label>
                </div>

              <div>
                <input type='radio' name='radio' id='radio'  />
                <label htmlFor='radio'>Interest Only</label>
                </div>
            </fieldset>
         <button>Calculate Repayments</button>
         </form>

        </section>

        {/* <!-- Empty results start --> */}

{ !show?
<section  className='bottom' >

          <img src="/assets/images/illustration-empty.svg" alt="" />
          <h2>Results shown here</h2>
          <p>
             Complete the form and click “calculate repayments” to see what 
  your monthly repayments would be.
          </p>
        </section>
        
        :

       

        <section className='bottomCompelete'>
          <h2>Your results</h2>
          <p>
            Your results are shown below based on the information you provided. 
  To adjust the results, edit the form and click “calculate repayments” again.
          </p>

          <div>
            <h3>Your monthly repayments {result}</h3>
            <p></p>

            <hr />

            <h3>Total you'll repay over the term</h3>
            <p></p>
          </div>
        </section>

}
      </main>
      
    </>
  )
}

export default App
