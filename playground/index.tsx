import { createContext, memo, use, useMemo, useState } from 'react'
import * as ReactDOM from 'react-dom/client'

// 🐨 rename this to FooterStateContext
const FooterStateContext = createContext<{
	color: string
	// 🐨 move this to the new FooterDispatchContext
	// setColor: (color: string) => void
	name: string
	// 🐨 move this to the new FooterDispatchContext
	// setName: (name: string) => void
} | null>(null)
// 💯 If you want to be able to easily distinguish between the two providers in
// the react dev tools, add a .displayName property to the context object:
FooterStateContext.displayName = 'FooterStateContext'

// 🐨 create a FooterDispatchContext that has the setColor and setName properties
const FooterDispatchContext = createContext<{
	setColor: (color: string) => void
	setName: (name: string) => void
} | null>({
	setColor: () => {},
	setName: () => {},
})
FooterDispatchContext.displayName = 'FooterDispatchContext'

function FooterProvider({ children }: { children: React.ReactNode }) {
	console.log(`FooterProvider component start executing`)
	
	const [color, setColor] = useState('black')
	const [name, setName] = useState('')

	// 🐨 split this value into two variables: footerStateValue and footerDispatchValue
	// const value = useMemo(
	// 	() => ({ color, setColor, name, setName }),
	// 	[color, name],
	// )

	const footerStateValue = useMemo(() => ( { color, name } ), [color, name])
	const footerDispatchValue = useMemo(() => ( { setColor, setName } ), [])

	console.log(`FooterProvider component start rendering`)

	return (
		// 🐨 render both context providers here with the appropriate values
		// <FooterStateContext value={value}>{children}</FooterStateContext>

		<FooterStateContext value={footerStateValue}>
			<FooterDispatchContext value={footerDispatchValue}>
				{children}
			</FooterDispatchContext>
		</FooterStateContext>	)
}

// 🐨 rename this to useFooterState and update the implementation
function useFooterState() {
	console.log(`useFooterState() called`)

	const context = use(FooterStateContext)
	
	if (!context) 
		throw new Error('FooterStateContext not found')
	
	return context
}

// 🐨 create a useFooterDispatch function similar to the hook above
function useFooterDispatch() {
	console.log(`useFooterDispatch() called`)

	const context = use(FooterDispatchContext)
	
	if (!context) 
		throw new Error('FooterDispatchContext not found')
	
	return context
}

const Footer = memo(function FooterImpl() {
	console.log(`FooterImpl component start executing`)

	// 🐨 update this to useFooterState
	const { color, name } = useFooterState()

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

// 💯 as extra credit, you can memo this component and it will *never* re-render
const FooterSetters = memo(function FooterSettersImpl() {
	console.log(`FooterSettersImpl component start executing`)

	// 🐨 update this to useFooterDispatch
	const { setColor, setName } = useFooterDispatch()

	console.log(`FooterSettersImpl component start rendering`)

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
})

function App() {
	console.log(`App component start executing`)

	const [appCount, setAppCount] = useState(0)

	console.log(`App component start rendering`)

	return (
		<FooterProvider>
			<div>
				<FooterSetters />
				<button onClick={() => setAppCount((c) => c + 1)}>
					The app count is {appCount}
				</button>
				<Main footer={<Footer />} />
			</div>
		</FooterProvider>
	)
}

const rootEl = document.createElement('div')
document.body.append(rootEl)
ReactDOM.createRoot(rootEl).render(<App />)
