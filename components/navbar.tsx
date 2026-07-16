import Image from "next/image";
import Link from "next/link";

export default function NavBar() {
    return <nav> 
        {" "}
        <div>
            <Link href="/">
            <Image src="/meal-plan-logo.png" alt="Logo" width={60} height={60} />
            </Link>
        </div>

        <div></div>
    </nav>;
}