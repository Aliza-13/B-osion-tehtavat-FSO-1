
import React, {useState} from 'react'

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const StatisticLine = ({ text, value }) => (
    <tr>
       <td>{text}</td>
       <td>{value}</td>
    </tr>
)

const Statistics = ({ hyva, neutraali, huono }) => {
    const total = hyva + neutraali + huono

    if (total === 0) {
        return <div>Ei ole vielä annettu palautetta</div>
    }

const average = (hyva - huono) / total
const positive = (hyva / total) * 100

return (
    <table>
        <tbody>
         <StatisticLine text="Hyvä" value={hyva} />
         <StatisticLine text="Neutraali" value={neutraali} />
         <StatisticLine text="Huono" value={huono} />
         <StatisticLine text="Keskiarvo" value={average.toFixed(2)} />
         <StatisticLine text="Positiivisia" value={positive.toFixed(1) + '%'} />
        </tbody>
    </table>
   )
}

const App = () => {
    const [hyva, setHyva] = useState(0)
    const [neutraali, setNeutraali] = useState(0)
    const [huono, setHuono] = useState(0)

return (
    <div>
        <h1>Kouluruokailutilasto</h1>

        <Button onClick={() => setHyva(hyva + 1)} text="hyvä" />
        <Button onClick={() => setNeutraali(neutraali + 1)} text="neutraali" />
        <Button onClick={() => setHuono(huono + 1)} text="huono" />

        <h2>Tilastot</h2>
        <Statistics 
            hyva={hyva}
            neutraali={neutraali}
            huono={huono}
        />
    </div>
  )
}

export default App
