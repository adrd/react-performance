import { type UseComboboxPropGetters } from 'downshift'
import { Suspense, memo, use, useState, useTransition } from 'react'
import { useSpinDelay } from 'spin-delay'
import { searchCities } from './cities/index.ts'
import './index.css'
import { useCombobox, useForceRerender } from './utils'

const initialCitiesPromise = searchCities('')

export function App() {
	console.log(`App component start rendering`)

	return (
		<Suspense fallback="Loading...">
			<CityChooser />
		</Suspense>
	)
}

function CityChooser() {
	console.log(`CityChooser component start executing`)
	
	const forceRerender = useForceRerender()
	const [isTransitionPending, startTransition] = useTransition()
	const [inputValue, setInputValue] = useState('')
	const [citiesPromise, setCitiesPromise] = useState(initialCitiesPromise)
	const cities = use(citiesPromise)
	
	const isPending = useSpinDelay(isTransitionPending)
	
	console.log(`CityChooser component start rendering`)

	const {
		selectedItem: selectedCity,
		highlightedIndex,
		getInputProps,
		getItemProps,
		getLabelProps,
		getMenuProps,
		selectItem,
	} = useCombobox({
		items: cities,
		inputValue,
		onInputValueChange: ({ inputValue: newValue = '' }) => {
			setInputValue(newValue)
			startTransition(() => {
				setCitiesPromise(searchCities(newValue))
			})
		},
		onSelectedItemChange: ({ selectedItem: selectedCity }) =>
			alert(
				selectedCity
					? `You selected ${selectedCity.name}`
					: 'Selection Cleared',
			),
		itemToString: (city) => (city ? city.name : ''),
	})

	return (
		<div className="city-app">
			<button onClick={forceRerender}>force rerender</button>
			<div>
				<label {...getLabelProps()}>Find a city</label>
				<div>
					<input {...getInputProps({ type: 'text' })} />
					<button onClick={() => selectItem(null)} aria-label="toggle menu">
						&#10005;
					</button>
				</div>
				<ul {...getMenuProps({ style: { opacity: isPending ? 0.6 : 1 } })}>
					{cities.map((city, index) => {
						// 🐨 compute the isHighlighted and isSelected states here and pass them as props
						const isSelected = selectedCity?.id === city.id
						const isHighlighted = highlightedIndex === index
						
						return (
							<ListItem
								key={city.id}
								index={index}
								// 💣 remove this prop
								// selectedCity={selectedCity}
								isSelected={isSelected}
								// 💣 remove this prop
								// highlightedIndex={highlightedIndex}
								isHighlighted={isHighlighted}
								city={city}
								getItemProps={getItemProps}
							/>
						)
					})}
				</ul>
			</div>
		</div>
	)
}

const ListItem = memo(
	function ListItem<City extends { id: string; name: string }>({
		index,
		city,
		isSelected,
		isHighlighted,
		getItemProps,
	}: {
		index: number
		city: City
		// 🐨 remove this and replace it with an isSelected prop
		// selectedCity: City | null
		isSelected: boolean
		// 🐨 remove this and replace it with an isHighlighted prop
		// highlightedIndex: number
		isHighlighted: boolean
		getItemProps: UseComboboxPropGetters<City>['getItemProps']
	}) {
		console.log(`ListItem start rendering`)
		
		return (
			<li
				key={city.id}
				{...getItemProps({
					index,
					item: city,
					style: {
						fontWeight: isSelected ? 'bold' : 'normal',
						backgroundColor: isHighlighted ? 'lightgray' : 'inherit',
					},
				})}
			>
				{city.name}
			</li>
		)
	},
	// 💣 remove this custom comparator
	// (prevProps, nextProps) => {
	// 	const prevIsSelected = prevProps.selectedCity?.id === prevProps.city.id
	// 	const nextIsSelected = nextProps.selectedCity?.id === nextProps.city.id
	// 	const prevIsHighlighted = prevProps.highlightedIndex === prevProps.index
	// 	const nextIsHighlighted = nextProps.highlightedIndex === nextProps.index
	// 	return (
	// 		prevProps.index === nextProps.index &&
	// 		prevProps.city === nextProps.city &&
	// 		prevIsSelected === nextIsSelected &&
	// 		prevIsHighlighted === nextIsHighlighted
	// 	)
	// },
)
