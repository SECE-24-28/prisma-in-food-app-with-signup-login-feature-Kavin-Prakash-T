import { PrismaClient } from './prisma/client/PrismaClient'

const prismaClientSingleton = () => {
  return new PrismaClient() // <-- Ensure no stray curly bracket is here
}

declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma
