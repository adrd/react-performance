import { createContext, memo, use, useMemo, useState } from 'react'
import * as ReactDOM from 'react-dom/client'

const FooterContext = createContext<{
	color: string
	name: string
} | null>(null)

function useFooter() {
	console.log(`useFooter() called`)

	const context = use(FooterContext)

	if (!context) 
		throw new Error('FooterContext not found')
	
	return context
}

const Footer = memo(function FooterImpl() {
	console.log(`FooterImpl component start executing`)
	
	const { color, name } = useFooter()
	
	console.log(`FooterImpl component start rendering`)
	console.log(`FooterImpl component was rendered at`, new Date().toLocaleTimeString());

	return (
		<footer style={{ color }}>
			I am the ({color}) footer, {name || 'Unnamed'}
		</footer>
	)
})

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

function FooterSetters({
	setColor,
	setName,
}: {
	setColor: (color: string) => void
	setName: (name: string) => void
}) {

	console.log(`FooterSetters component start rendering`)

	return (
		<>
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
					<input onChange={(e) => setName(e.currentTarget.value)} />
				</label>
			</div>
		</>
	)
}

function App() {
	console.log(`App component start executing`)
	
	const [appCount, setAppCount] = useState(0)
	const [color, setColor] = useState('black')
	const [name, setName] = useState('')
	
	// 🐨 wrap this in useMemo
	const value = useMemo(() => ( { color, name } ), [color, name]) 

	console.log(`App component start rendering`)
	
	return (
		<FooterContext value={value}>
			<div>
				<FooterSetters setName={setName} setColor={setColor} />
				<button onClick={() => setAppCount((c) => c + 1)}>
					The app count is {appCount}
				</button>
				<Main footer={<Footer />} />
			</div>
		</FooterContext>
	)
}

const rootEl = document.createElement('div')
document.body.append(rootEl)
ReactDOM.createRoot(rootEl).render(<App />)
