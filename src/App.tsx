import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import './App.css'

function getFirstDigit(num: number) {
  const text = String(num)
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (char >= '1' && char <= '9') {
      return Number(char)
    }
  }
  return 0
}

// vzorecek https://cs.wikipedia.org/wiki/Benford%C5%AFv_z%C3%A1kon
function benford(digit: number) {
  return Math.log10(1 + 1 / digit) * 100
}

function App() {
  const [text, setText] = useState('')
  const [column, setColumn] = useState(0)

  const lines = text.split('\n')

  let separator = ','
  if (lines[0].includes(';')) {
    separator = ';'
  }

  const headers = lines[0].split(separator)

  const numbers: number[] = []
  for (let i = 1; i < lines.length; i++) {
    const cells = lines[i].split(separator)
    if (cells[column]) {
      numbers.push(Number(cells[column].replace(',', '.')))
    }
  }

  const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  let total = 0
  for (const num of numbers) {
    const d = getFirstDigit(num)
    if (d > 0) {
      counts[d]++
      total++
    }
  }


  function actual(digit: number) {
    if (total === 0) {
      return 0
    }
    return (counts[digit] / total) * 100
  }

  const chartData = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => ({
    digit: d,
    actual: Number(actual(d).toFixed(1)),
    benford: Number(benford(d).toFixed(1)),
  }))

  return (
    <div className="app">
      <h1>Benforduv zakon</h1>

      <input
        type="file"
        accept=".csv"
        onChange={async (e) => {
          const files = e.target.files
          if (files && files.length > 0) {
            setText(await files[0].text())
          }
        }}
      />

      <p>
        Sloupec:
        <select value={column} onChange={(e) => setColumn(Number(e.target.value))}>
          {headers.map((name, i) => (
            <option key={i} value={i}>{name}</option>
          ))}
        </select>
      </p>

      <p>Pocet cisel: {total}</p>

      <BarChart width={700} height={350} data={chartData}>
        <XAxis dataKey="digit" />
        <YAxis unit=" %" />
        <Tooltip />
        <Legend />
        <Bar dataKey="actual" name="Skutecnost" fill="steelblue" />
        <Bar dataKey="benford" name="Benford" fill="orange" />
      </BarChart>

      <table>
        <tbody>
        <tr>
          <th>Cislice</th>
          <th>Pocet</th>
          <th>Skutecnost %</th>
          <th>Benford %</th>
        </tr>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <tr key={d}>
            <td>{d}</td>
            <td>{counts[d]}</td>
            <td>{actual(d).toFixed(1)}</td>
            <td>{benford(d).toFixed(1)}</td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
