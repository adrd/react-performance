import { createContext, use, useState } from 'react'
import * as ReactDOM from 'react-dom/client'

// 🐨 create a ColorContext
const ColorContext = createContext<string | null>(null)

function useColor() {
	console.log(`useColor() called`)

	const context = use(ColorContext)

	if (!context) {
		throw new Error('ColorContext not found');
	}

	return context
}

// 🐨 remove the prop
// function Footer({ color }: { color: string }) {
function Footer() {
	console.log(`Footer component start executing`)
	
	// 🐨 get the color from the ColorContext
	const color = useColor()

	console.log(`Footer component start rendering`)

	return <footer style={{ color }}>I am the ({color}) footer</footer>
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

// 🐨 create the <Footer /> out here and assign it to a footer variable
const footer = <Footer />

function App() {
	console.log(`App component start executing`)
	
	const [color, setColor] = useState('black')
	const [appCount, setAppCount] = useState(0)
	
	console.log(`App component start rendering`)

	// 🐨 wrap all this with the ColorContext provider and pass the color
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
				<button onClick={() => setAppCount((c) => c + 1)}>
					The app count is {appCount}
				</button>
				{/* 🐨 remove the color prop and move this outside the component again */}
				{/* <Main footer={<Footer color={color} />} /> */}
				<Main footer={footer} />
			</div>
		</ColorContext>
	)
}

const rootEl = document.createElement('div')
document.body.append(rootEl)
ReactDOM.createRoot(rootEl).render(<App />)
