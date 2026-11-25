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

// zatim testovaci cisla
const numbers = [123, 1890, 25, 0.034, 1450, 310, -78, 19, 1200, 56, 2.4, 990]

function App() {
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

  return (
    <div>
      <h1>Benforduv zakon</h1>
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
