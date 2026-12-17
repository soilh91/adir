import Link from "next/link"
export default function Navbar(){

    
    return(

        <nav className="flex gap-6 p-4">
            <Link href="/dashboard">Dashboard</Link> 
            <Link href="/transaction">Transaction</Link>
            <Link href="/budgets">Budgets</Link>
            <Link href="/settings">Settings</Link> 
        </nav>
    )

}