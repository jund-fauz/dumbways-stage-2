import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
    await prisma.order.deleteMany()
    await prisma.product.deleteMany()
    await prisma.user.deleteMany()
    await prisma.supplier.deleteMany()

    const users = await prisma.user.createMany({
        data: [
            { name: "Alice", email: "alice@example.com" },
            { name: "Bob", email: "bob@example.com" },
            { name: "Charlie", email: "charlie@example.com" }
        ]
    })

    const products = await prisma.product.createMany({
        data: [
            { name: "Keyboard", price: 350_000, stock: 12 },
            { name: "Mouse", price: 150_000, stock: 30 },
            { name: "Monitor", price: 1_500_000, stock: 5 },
            { name: "Laptop", price: 8_000_000, stock: 3 },
            { name: "USB Hub", price: 100_000, stock: 50 }
        ]
    })

    const orders = await prisma.order.createMany({
        data: [
            { userId: 1, productId: 1, quantity: 2 },
            { userId: 1, productId: 2, quantity: 1 },
            { userId: 2, productId: 3, quantity: 1 },
            { userId: 2, productId: 2, quantity: 2 },
            { userId: 3, productId: 2, quantity: 4 },
            { userId: 3, productId: 5, quantity: 3 }
        ],
    })
    
    const suppliers = await prisma.supplier.createMany({
        data: [
            { name: "Tech Supplies Co.", stock: 100 },
            { name: "Gadget World", stock: 200 },
            { name: "ElectroMart", stock: 150 },
            { name: "Gizmo Hub", stock: 300 },
            { name: "Device Depot", stock: 250 }
        ]
    })
}

main()
    .then(async () => {
        console.log('Seeding completed ✅')
    })
    .catch(async (e) => {
        console.error(e)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
        