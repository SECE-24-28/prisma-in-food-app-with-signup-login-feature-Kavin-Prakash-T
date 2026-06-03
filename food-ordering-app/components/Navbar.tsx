import Link from "next/link"

const Navbar = () => {
  return (
    <header className="p-4 border-b">
      <div>
        <Link href="/">
          <h1>Food Ordering Website</h1>
        </Link>
      </div>

      <nav>
        <Link href="/">Menu</Link>
        <Link href="/search">Search</Link>
        <Link href="/cart">Cart</Link>
      </nav>
    </header>
  )
}

export default Navbar