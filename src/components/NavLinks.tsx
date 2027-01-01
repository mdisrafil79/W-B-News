import { cacheLife } from "next/cache";
import Link from "next/link";
interface Nav {
    slug: string;
    title: string;
    topicId: string | null;
    url: string;
    scrapable: boolean;
}

const NavLinks = async () => {
    "use cache";
    cacheLife("hours");

    let navs: Nav[] = [];

    try {
        const res = await fetch("https://news-api-v2.vercel.app/api/categories");

        if (!res.ok) {
            throw new Error(`Categories API returned ${res.status}`);
        }

        const data = await res.json();
        navs = Array.isArray(data.data) ? data.data : [];
    } catch (error) {
        console.error("Could not load news categories:", error);
    }

    const filteredNavs = navs.filter((nav) => nav.scrapable);

    return (
        <div className="flex gap-5 justify-center mt-5">
            <Link href={"/"}>হোম</Link>
            {filteredNavs.map((nav) => (
                <Link key={nav.slug} href={nav.url}>
                    {nav.title}
                </Link>
            ))}
        </div>
    );
};

export default NavLinks;