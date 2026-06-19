import { createContext, use, useMemo, useState } from 'react'
import * as ReactDOM from 'react-dom/client'

const ColorContext = createContext<string | null>(null)

function useColor() {
	console.log(`useColor() called`)

	const color = use(ColorContext)

	if (!color) 
		throw new Error('ColorContext not found')
	
	return color
}

function Footer({ name }: { name: string }) {
	console.log(`Footer component start executing`)
	
	const color = useColor()
	
	console.log(`Footer component start rendering`)

	return (
		<footer style={{ color }}>
			I am the ({color}) footer, {name || 'Unnamed'}
		</footer>
	)
}

function Main({ footer }: { footer: React.ReactNode }) {
	console.log(`Main component start executing`)

	const [count, setCount] = useState(0)
	const increment = () => setCount((c) => c + 1)
	
	console.log(`Main component start rendering`)
	
	return (
		<div>
			<button onClick={increment}>The count is {count}</button>
			{footer}
		</div>
	)
}

function App() {
	console.log(`App component start executing`)
	
	const [appCount, setAppCount] = useState(0)
	const [color, setColor] = useState('black')
	const [name, setName] = useState('Kody')

	// 🐨 memoize the footer variable here with useMemo
	// <Footer name={name} />
	const footer = useMemo(() => ( <Footer name={name} /> ), [name]) 
	
	console.log(`App component start rendering`)

	return (
		<ColorContext value={color}>
			<div>
				<div>
					<p>Set the footer color:</p>
					<div style={{ display: 'flex', gap: 4 }}>
						<button onClick={() => setColor('black')}>Black</button>
						<button onClick={() => setColor('blue')}>Blue</button>
						<button onClick={() => setColor('green')}>Green</button>
					</div>
				</div>
				<div>
					<p>Set the footer name:</p>
					<label>
						Name:
						<input
							value={name}
							onChange={(e) => setName(e.currentTarget.value)}
						/>
					</label>
				</div>
				<button onClick={() => setAppCount((c) => c + 1)}>
					The app count is {appCount}
				</button>
				<Main footer={footer} />
			</div>
		</ColorContext>
	)
}

const rootEl = document.createElement('div')
document.body.append(rootEl)
ReactDOM.createRoot(rootEl).render(<App />)
