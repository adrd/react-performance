import { useState } from 'react'
import * as ReactDOM from 'react-dom/client'

function Footer() {
	console.log(`Footer component start rendering`)
	return <footer>I am the footer</footer>
}

// 🐨 assign a <Footer /> to a footer variable here
const footer = <Footer />

function App() {
	console.log(`App component start executing`)
	
	const [count, setCount] = useState(0)
	const increment = () => setCount((c) => c + 1)
	
	console.log(`App component start rendering`)
	
	return (
		<div>
			<button onClick={increment}>The count is {count}</button>
			{/* 🐨 change this to an interpolation and interpolate the footer */}
			{footer}
		</div>
	)
}

const rootEl = document.createElement('div')
document.body.append(rootEl)
ReactDOM.createRoot(rootEl).render(<App />)
