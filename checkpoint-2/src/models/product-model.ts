export interface Product {
	id: number
	name: string
	price: number
}

export const products: Product[] = [
	{ id: 1, name: 'Laptop', price: 1000 },
	{ id: 2, name: 'Smartphone', price: 500 },
]