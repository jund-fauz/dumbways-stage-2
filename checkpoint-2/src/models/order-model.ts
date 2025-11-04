export interface Order {
    id: number
    productIds: number[]
    totalAmount: number
}

export const orders: Order[] = [
    { id: 1, productIds: [1, 2], totalAmount: 1500 },
    { id: 2, productIds: [2], totalAmount: 500 },
]